import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Menu, X } from 'lucide-react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Tech', href: '#tech' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-40 bg-dark/80 backdrop-blur-md border-b border-neon-cyan/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <motion.a
          href="#hero"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 font-mono text-neon-cyan font-bold text-xl"
          aria-label="Himanshu Kumar - back to top"
        >
          <Terminal size={24} aria-hidden="true" />
          <span>MY.REPO</span>
        </motion.a>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden md:flex gap-8 font-mono text-sm"
        >
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-gray-400 hover:text-neon-cyan transition-colors relative group"
            >
              <span className="text-neon-green mr-1">&gt;</span>
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-neon-cyan transition-all group-hover:w-full"></span>
            </a>
          ))}
        </motion.div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden text-neon-cyan p-2 rounded border border-gray-800 hover:border-neon-cyan transition-colors"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden bg-dark/95 backdrop-blur-md border-t border-gray-800"
          >
            <div className="flex flex-col px-6 py-2">
              {links.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-3 font-mono text-sm text-gray-400 hover:text-neon-cyan border-b border-gray-900 last:border-b-0 transition-colors"
                >
                  <span className="text-neon-green mr-1">&gt;</span>
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
