import { PageElement } from '@/lib/editor-types'
import { HeroSection } from './elements/hero-section'
import { FeaturesSection } from './elements/features-section'
import { TestimonialsSection } from './elements/testimonials-section'
import { PricingSection } from './elements/pricing-section'
import { ContactSection } from './elements/contact-section'
import { FooterSection } from './elements/footer-section'

interface ElementRendererProps {
  element: PageElement
  isEditing?: boolean
  onSelect?: (id: string) => void
  isSelected?: boolean
}

export function ElementRenderer({
  element,
  isEditing,
  onSelect,
  isSelected,
}: ElementRendererProps) {
  const containerClass = `${
    isEditing && isSelected ? 'ring-2 ring-blue-500' : ''
  } ${isEditing ? 'cursor-pointer hover:ring-1 hover:ring-blue-300' : ''}`

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onSelect?.(element.id)
  }

  const renderElement = () => {
    switch (element.type) {
      case 'hero':
        return <HeroSection {...element.props} />
      case 'features':
        return <FeaturesSection {...element.props} />
      case 'testimonials':
        return <TestimonialsSection {...element.props} />
      case 'pricing':
        return <PricingSection {...element.props} />
      case 'contact':
        return <ContactSection {...element.props} />
      case 'footer':
        return <FooterSection {...element.props} />
      default:
        return <div>Unknown component</div>
    }
  }

  return (
    <div
      className={containerClass}
      onClick={isEditing ? handleClick : undefined}
    >
      {renderElement()}
    </div>
  )
}
