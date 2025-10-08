import OpenAI from 'openai';
import { NextRequest, NextResponse } from 'next/server';

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001",
    "X-Title": process.env.NEXT_PUBLIC_SITE_NAME || "NanoBanana",
  },
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { images, prompt } = body;

    console.log('API request received:', {
      hasImages: images && images.length > 0,
      imageCount: images?.length || 0,
      promptLength: prompt?.length || 0
    });

    if (!prompt || prompt.trim() === '') {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Prepare the messages for the API
    const content = [];

    // Add specific instruction for image generation
    let finalPrompt = prompt;
    if (images && images.length > 0) {
      finalPrompt = `Generate a creative variation of the provided image(s). ${prompt}. Please create and return an actual image, not just a description.`;
    } else {
      finalPrompt = `Create an image based on this description: ${prompt}. Please generate and return an actual image, not just a description.`;
    }

    // Add text prompt
    content.push({
      type: "text",
      text: finalPrompt
    });

    // Add images to the content if provided (for image-to-image)
    if (images && images.length > 0) {
      images.forEach((imageData: string) => {
        content.push({
          type: "image_url",
          image_url: {
            url: imageData
          }
        });
      });
    }

    console.log('Sending request to OpenRouter...');

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.5-flash-image-preview",
      messages: [
        {
          role: "user",
          content: content
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    console.log('OpenRouter response received');

    const message = completion.choices[0]?.message;
    console.log('Message keys:', Object.keys(message || {}));

    if (!message) {
      console.error('No message in response:', completion);
      return NextResponse.json(
        { error: 'No response from AI model' },
        { status: 500 }
      );
    }

    // Check if there are images in the response (for Gemini image generation)
    if (message.images && Array.isArray(message.images) && message.images.length > 0) {
      const imageContent = message.images[0];
      if (imageContent && imageContent.image_url && imageContent.image_url.url) {
        console.log('Found generated image in response');
        return NextResponse.json({
          success: true,
          result: imageContent.image_url.url,
          type: 'image',
          description: message.content || 'Generated image'
        });
      }
    }

    // Check if there's image content in the response content array
    if (message.content && Array.isArray(message.content)) {
      const imageContent = message.content.find((item: any) => item.type === 'image_url');

      if (imageContent && imageContent.image_url) {
        console.log('Found image in content array');
        return NextResponse.json({
          success: true,
          result: imageContent.image_url.url,
          type: 'image',
          description: message.content.find((item: any) => item.type === 'text')?.text || 'Generated image'
        });
      }
    }

    // Fallback to text content
    const responseText = message.content;

    if (!responseText) {
      console.error('No content in response:', completion);
      return NextResponse.json(
        { error: 'No response from AI model' },
        { status: 500 }
      );
    }

    console.log('Response text:', typeof responseText === 'string' ? responseText.substring(0, 100) + '...' : 'Non-string response');

    return NextResponse.json({
      success: true,
      result: responseText,
      type: 'text',
      description: responseText
    });

  } catch (error) {
    console.error('API Error:', error);

    // Provide more detailed error information
    let errorMessage = 'Failed to generate image variation';
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}