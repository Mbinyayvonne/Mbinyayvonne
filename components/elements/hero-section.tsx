import { Button } from '@/components/ui/button'

interface HeroSectionProps {
  title?: string
  subtitle?: string
  buttonText?: string
  backgroundImage?: string
  layout?: 'centered' | 'left' | 'right'
}

export function HeroSection({
  title = 'Welcome to Your Site',
  subtitle = 'Create amazing websites with our builder',
  buttonText = 'Get Started',
  backgroundImage = '',
  layout = 'centered',
}: HeroSectionProps) {
  const bgStyle = backgroundImage
    ? { backgroundImage: `url(${backgroundImage})` }
    : {}

  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden"
      style={bgStyle}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-20">
        <div
          className={`text-center ${
            layout === 'left' ? 'text-left' : layout === 'right' ? 'text-right' : ''
          }`}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-2xl">
            {subtitle}
          </p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            {buttonText}
          </Button>
        </div>
      </div>
    </section>
  )
}
