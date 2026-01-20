import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const menuItems = [
  { label: 'Platform', href: '/platform' },
  { label: 'Intelligence', href: '/intelligence' },
  { label: 'Coverage', href: '/coverage' },
  { label: 'Enterprise', href: '/enterprise' },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show/hide based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      
      // Track if scrolled for brand shortening
      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
  };

  const handleActivateClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsOpen(false);
    navigate('/onboarding');
  };

  return (
    <>
      {/* Fixed Navigation Bar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: isHidden ? -100 : 0, 
          opacity: isHidden ? 0 : 1 
        }}
        transition={{ duration: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12 md:py-6 transition-all duration-300 ${
          isScrolled ? 'bg-[hsl(0_0%_2%/0.8)] backdrop-blur-xl' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" onClick={(e) => handleNavClick(e, '#')} className="flex items-center gap-2 group" data-magnetic>
            <div className="relative h-6 w-6">
              <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0.5 rounded-full bg-void" />
              <div className="absolute inset-1.5 rounded-full bg-gradient-primary" />
            </div>
            <motion.span 
              className="text-display text-sm tracking-widest"
              animate={{ width: isScrolled ? 'auto' : 'auto' }}
            >
              {isScrolled ? (
                <span className="gradient-text">AK</span>
              ) : (
                <>ALERT<span className="gradient-text">KORE</span></>
              )}
            </motion.span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-meta hover:text-foreground transition-colors relative group"
                data-magnetic
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gradient-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA + Menu Button */}
          <div className="flex items-center gap-4">
            <a
              href="/onboarding"
              onClick={handleActivateClick}
              className="hidden md:block text-meta glass px-4 py-2 rounded-full hover:bg-secondary transition-colors"
              data-magnetic
            >
              Request Access
            </a>
            
            {/* Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative w-10 h-10 flex items-center justify-center glass rounded-full md:hidden"
              data-magnetic
            >
              <div className="w-5 flex flex-col gap-1.5">
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 6 : 0 }}
                  className="w-full h-px bg-foreground origin-left"
                />
                <motion.span
                  animate={{ opacity: isOpen ? 0 : 1 }}
                  className="w-full h-px bg-foreground"
                />
                <motion.span
                  animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -6 : 0 }}
                  className="w-full h-px bg-foreground origin-left"
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 bg-void/95 backdrop-blur-xl flex items-center justify-center md:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={(e) => handleNavClick(e, item.href)}
                  onMouseEnter={() => setHoveredItem(item.label)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`text-display text-4xl transition-opacity duration-300 ${
                    hoveredItem && hoveredItem !== item.label ? 'opacity-30' : 'opacity-100'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
              
              <motion.a
                href="/onboarding"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: menuItems.length * 0.1 }}
                onClick={handleActivateClick}
                className="mt-8 px-8 py-4 glass rounded-full text-meta gradient-border"
              >
                Request Access
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
