export type ElementType =
  | 'hero'
  | 'features'
  | 'testimonials'
  | 'pricing'
  | 'contact'
  | 'footer'
  | 'section'
  | 'text'
  | 'button'
  | 'image'
  | 'form'
  | 'video'

export interface PageElement {
  id: string
  type: ElementType
  props: Record<string, any>
  children?: PageElement[]
  styles?: Record<string, string>
}

export interface EditableComponent {
  name: string
  icon: string
  type: ElementType
  defaultProps: Record<string, any>
  category: 'hero' | 'content' | 'forms' | 'social' | 'other'
}

export interface CanvasState {
  elements: PageElement[]
  selectedElementId: string | null
  history: PageElement[][]
  historyIndex: number
}

export const COMPONENT_LIBRARY: EditableComponent[] = [
  {
    name: 'Hero Section',
    icon: '🎯',
    type: 'hero',
    category: 'hero',
    defaultProps: {
      title: 'Welcome to Your Site',
      subtitle: 'Create amazing websites with our builder',
      buttonText: 'Get Started',
      backgroundImage: '',
      layout: 'centered',
    },
  },
  {
    name: 'Features',
    icon: '✨',
    type: 'features',
    category: 'content',
    defaultProps: {
      title: 'Key Features',
      features: [
        { icon: '⚡', title: 'Fast', description: 'Lightning quick performance' },
        { icon: '🔒', title: 'Secure', description: 'Enterprise-grade security' },
        { icon: '📱', title: 'Responsive', description: 'Works on all devices' },
      ],
      columns: 3,
    },
  },
  {
    name: 'Testimonials',
    icon: '💬',
    type: 'testimonials',
    category: 'social',
    defaultProps: {
      title: 'What Our Clients Say',
      testimonials: [
        {
          name: 'John Doe',
          role: 'CEO, Company',
          text: 'This is an amazing product!',
          image: '',
        },
      ],
    },
  },
  {
    name: 'Pricing',
    icon: '💰',
    type: 'pricing',
    category: 'content',
    defaultProps: {
      title: 'Simple Pricing',
      plans: [
        {
          name: 'Starter',
          price: '$9',
          features: ['Feature 1', 'Feature 2'],
          highlighted: false,
        },
        {
          name: 'Pro',
          price: '$29',
          features: ['Feature 1', 'Feature 2', 'Feature 3'],
          highlighted: true,
        },
      ],
    },
  },
  {
    name: 'Contact Form',
    icon: '📧',
    type: 'contact',
    category: 'forms',
    defaultProps: {
      title: 'Get in Touch',
      fields: [
        { name: 'name', label: 'Name', type: 'text', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'message', label: 'Message', type: 'textarea', required: true },
      ],
      submitButtonText: 'Send Message',
    },
  },
  {
    name: 'Footer',
    icon: '🔗',
    type: 'footer',
    category: 'other',
    defaultProps: {
      links: [
        { text: 'About', url: '#' },
        { text: 'Contact', url: '#' },
        { text: 'Privacy', url: '#' },
      ],
      socialLinks: [
        { platform: 'twitter', url: '#' },
        { platform: 'linkedin', url: '#' },
      ],
      copyright: '© 2024 Your Company. All rights reserved.',
    },
  },
]
