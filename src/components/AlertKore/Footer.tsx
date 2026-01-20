import { motion } from 'framer-motion';

const footerLinks = {
  product: [
    { label: 'Platform', href: '#platform' },
    { label: 'Intelligence', href: '#intelligence' },
    { label: 'Coverage', href: '#coverage' },
    { label: 'Enterprise', href: '#enterprise' },
    { label: 'API', href: '#api' },
  ],
  company: [
    { label: 'About', href: '#about' },
    { label: 'Careers', href: '#careers' },
    { label: 'Press', href: '#press' },
    { label: 'Contact', href: '#contact' },
  ],
  legal: [
    { label: 'Privacy', href: '#privacy' },
    { label: 'Terms', href: '#terms' },
    { label: 'Security', href: '#security' },
  ],
};

export const Footer = () => {
  return (
    <footer className="relative py-20 border-t border-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="relative h-6 w-6">
                <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-50" />
                <div className="absolute inset-0.5 rounded-full bg-void" />
                <div className="absolute inset-1.5 rounded-full bg-gradient-primary" />
              </div>
              <span className="text-display text-sm tracking-widest">
                ALERT<span className="gradient-text">KORE</span>
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Environmental intelligence infrastructure for those who refuse to be caught off guard.
            </p>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-meta">All systems operational</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-meta mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-meta mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-meta mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} AlertKore™. Environmental Intelligence Platform.
          </p>
          
          {/* Audio reactive bars (decorative) */}
          <div className="flex items-end gap-0.5 h-4">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: [4, Math.random() * 12 + 4, 4],
                }}
                transition={{
                  duration: 0.5 + Math.random() * 0.5,
                  repeat: Infinity,
                  repeatType: 'reverse',
                }}
                className="w-0.5 bg-gradient-primary rounded-full"
                style={{ height: 4 }}
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
