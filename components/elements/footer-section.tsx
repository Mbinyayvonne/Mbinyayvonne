interface FooterLink {
  text: string
  url: string
}

interface SocialLink {
  platform: string
  url: string
}

interface FooterSectionProps {
  links?: FooterLink[]
  socialLinks?: SocialLink[]
  copyright?: string
}

export function FooterSection({
  links = [
    { text: 'About', url: '#' },
    { text: 'Contact', url: '#' },
    { text: 'Privacy', url: '#' },
  ],
  socialLinks = [
    { platform: 'twitter', url: '#' },
    { platform: 'linkedin', url: '#' },
  ],
  copyright = '© 2024 Your Company. All rights reserved.',
}: FooterSectionProps) {
  return (
    <footer className="bg-slate-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {links.map((link, idx) => (
                <li key={idx}>
                  <a href={link.url} className="hover:text-blue-400">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Follow Us</h3>
            <div className="space-y-2">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  className="block hover:text-blue-400 capitalize"
                >
                  {social.platform}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <p className="text-sm text-gray-400">
              Get in touch with us for more information
            </p>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8">
          <p className="text-center text-sm text-gray-400">{copyright}</p>
        </div>
      </div>
    </footer>
  )
}
