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

export async function GET() {
  try {
    console.log('Testing API connection...');
    console.log('API Key present:', !!process.env.OPENROUTER_API_KEY);
    console.log('API Key length:', process.env.OPENROUTER_API_KEY?.length);

    // Simple text completion test
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.5-flash-image-preview",
      messages: [
        {
          role: "user",
          content: "Hello, respond with 'API connection successful'"
        }
      ],
      max_tokens: 50,
    });

    const responseText = completion.choices[0]?.message?.content;

    return NextResponse.json({
      success: true,
      message: 'API connection test successful',
      response: responseText
    });

  } catch (error) {
    console.error('API Test Error:', error);

    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      details: error
    }, { status: 500 });
  }
}