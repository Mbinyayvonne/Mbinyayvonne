import { PageElement } from './editor-types'

export function generateHTML(elements: PageElement[], title: string = 'My Website'): string {
  const componentHTML = elements
    .map((el) => generateComponentHTML(el))
    .join('\n')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; line-height: 1.6; color: #333; }
    
    .hero { background: linear-gradient(135deg, #1e293b 0%, #334155 100%); color: white; padding: 120px 40px; text-align: center; }
    .hero h1 { font-size: 3.5rem; margin-bottom: 20px; font-weight: 700; }
    .hero p { font-size: 1.25rem; margin-bottom: 40px; opacity: 0.9; }
    .hero button { background: #3b82f6; color: white; border: none; padding: 12px 30px; font-size: 1rem; border-radius: 6px; cursor: pointer; }
    
    .features { padding: 80px 40px; background: #f8fafc; }
    .features h2 { font-size: 2.5rem; text-align: center; margin-bottom: 60px; }
    .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 40px; max-width: 1200px; margin: 0 auto; }
    .feature-card { background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    
    .pricing { padding: 80px 40px; }
    .pricing h2 { font-size: 2.5rem; text-align: center; margin-bottom: 60px; }
    .pricing-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; max-width: 1200px; margin: 0 auto; }
    .price-card { background: white; padding: 40px; border: 1px solid #e2e8f0; border-radius: 8px; text-align: center; }
    .price-card h3 { font-size: 1.5rem; margin-bottom: 10px; }
    
    .testimonials { padding: 80px 40px; background: #f8fafc; }
    .testimonials h2 { font-size: 2.5rem; text-align: center; margin-bottom: 60px; }
    .testimonials-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; max-width: 1200px; margin: 0 auto; }
    .testimonial { background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
    
    .contact { padding: 80px 40px; max-width: 600px; margin: 0 auto; }
    .contact h2 { font-size: 2.5rem; margin-bottom: 40px; text-align: center; }
    .contact form { display: flex; flex-direction: column; gap: 20px; }
    .contact input, .contact textarea { padding: 12px; border: 1px solid #e2e8f0; border-radius: 6px; font-size: 1rem; }
    
    footer { background: #1e293b; color: white; padding: 40px; text-align: center; margin-top: 80px; }
    
    @media (max-width: 768px) {
      .hero h1 { font-size: 2rem; }
      .features-grid, .pricing-grid, .testimonials-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  ${componentHTML}
</body>
</html>`
}

function generateComponentHTML(el: PageElement): string {
  switch (el.type) {
    case 'hero':
      return `<div class="hero">
  <h1>${el.props.title || 'Welcome'}</h1>
  <p>${el.props.subtitle || 'Your amazing website'}</p>
  <button>${el.props.ctaText || 'Get Started'}</button>
</div>`

    case 'features':
      return `<section class="features">
  <h2>Features</h2>
  <div class="features-grid">
    <div class="feature-card">
      <h3>Fast</h3>
      <p>Lightning quick performance</p>
    </div>
    <div class="feature-card">
      <h3>Reliable</h3>
      <p>99.9% uptime guaranteed</p>
    </div>
    <div class="feature-card">
      <h3>Secure</h3>
      <p>Enterprise-grade security</p>
    </div>
  </div>
</section>`

    case 'pricing':
      return `<section class="pricing">
  <h2>Pricing Plans</h2>
  <div class="pricing-grid">
    <div class="price-card">
      <h3>Starter</h3>
      <p style="font-size: 2rem; margin: 20px 0;">$29<span style="font-size: 1rem;">/mo</span></p>
      <p>Perfect for getting started</p>
    </div>
    <div class="price-card">
      <h3>Professional</h3>
      <p style="font-size: 2rem; margin: 20px 0;">$79<span style="font-size: 1rem;">/mo</span></p>
      <p>For growing businesses</p>
    </div>
    <div class="price-card">
      <h3>Enterprise</h3>
      <p style="font-size: 2rem; margin: 20px 0;">Custom</p>
      <p>For large organizations</p>
    </div>
  </div>
</section>`

    case 'testimonials':
      return `<section class="testimonials">
  <h2>What Our Customers Say</h2>
  <div class="testimonials-grid">
    <div class="testimonial">
      <p>"Amazing service and support!"</p>
      <p style="margin-top: 15px; font-weight: bold;">- Happy Customer</p>
    </div>
    <div class="testimonial">
      <p>"Best decision we made for our business."</p>
      <p style="margin-top: 15px; font-weight: bold;">- Satisfied User</p>
    </div>
    <div class="testimonial">
      <p>"Highly recommend to everyone!"</p>
      <p style="margin-top: 15px; font-weight: bold;">- Awesome Client</p>
    </div>
  </div>
</section>`

    case 'contact':
      return `<section class="contact">
  <h2>Get in Touch</h2>
  <form>
    <input type="text" placeholder="Your Name" required>
    <input type="email" placeholder="Your Email" required>
    <textarea placeholder="Your Message" rows="5" required></textarea>
    <button type="submit">Send Message</button>
  </form>
</section>`

    case 'footer':
      return `<footer>
  <p>&copy; 2026 Your Company. All rights reserved.</p>
  <p style="margin-top: 10px; opacity: 0.8;">Built with our website builder</p>
</footer>`

    default:
      return ''
  }
}

export function downloadHTML(elements: PageElement[], filename: string = 'website.html') {
  const html = generateHTML(elements)
  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
