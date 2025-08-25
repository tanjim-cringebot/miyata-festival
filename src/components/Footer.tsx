import Link from 'next/link'

const quickLinks = [
  { name: 'About', href: '/about' },
  { name: 'Pillars', href: '/pillars' },
  { name: 'Stages', href: '/stages' },
  { name: 'Location', href: '/location' },
  { name: 'Contact', href: '/contact' },
]

const socialLinks = [
  { name: 'Instagram', href: '#', icon: '📷' },
  { name: 'Facebook', href: '#', icon: '👤' },
  { name: 'Twitter', href: '#', icon: '🐦' },
]

export default function Footer() {
  return (
    <footer className="bg-forest-gradient border-t border-forest-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Festival Info */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold bg-glow-gradient bg-clip-text text-transparent mb-4">
              Miyata Festival
            </h3>
            <div className="space-y-2 text-forest-100">
              <p className="flex items-center">
                <span className="mr-2">📅</span>
                <span>October 24-25, 2025</span>
              </p>
              <p className="flex items-center">
                <span className="mr-2">📍</span>
                <span>The Royena Resort, Gazipur</span>
              </p>
              <p className="flex items-center">
                <span className="mr-2">🌲</span>
                <span>Music • Culture • Love • Oneness</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-glow-400 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-forest-200 hover:text-glow-400 transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media & Contact */}
          <div>
            <h4 className="text-lg font-semibold text-glow-400 mb-4">Connect</h4>
            <div className="space-y-3">
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="text-forest-200 hover:text-glow-400 transition-colors duration-300 text-xl"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
              <div className="text-forest-200">
                <p className="text-sm">info@miyatafestival.jp</p>
                <p className="text-sm">+81-XXX-XXXX-XXXX</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-forest-800/50 flex flex-col md:flex-row justify-between items-center">
          <div className="text-forest-300 text-sm">
            © 2024 Miyata Festival. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-forest-300 hover:text-glow-400 text-sm transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-forest-300 hover:text-glow-400 text-sm transition-colors duration-300">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-glow-gradient opacity-50"></div>
    </footer>
  )
}
