interface BananaDecorationProps {
  className?: string
  size?: number
}

export default function BananaDecoration({ className = "", size = 100 }: BananaDecorationProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M30 20C30 20 25 15 20 20C15 25 15 30 20 35C20 35 25 70 40 80C55 90 70 85 75 75C80 65 75 50 70 45C65 40 60 38 55 40C50 42 48 48 50 53C52 58 58 60 63 58C68 56 70 50 68 45"
        fill="#FFD93D"
        stroke="#FFC107"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M28 22C28 22 32 18 35 20C38 22 38 26 35 28" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
