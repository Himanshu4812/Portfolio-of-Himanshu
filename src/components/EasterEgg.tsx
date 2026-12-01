import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EasterEgg = () => {
  const [input, setInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const secretCode = 'hireme';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return;
      setInput((prev) => (prev + e.key).slice(-secretCode.length).toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (input !== secretCode) return;

    setUnlocked(true);
    setInput('');
    const timer = setTimeout(() => setUnlocked(false), 4000);
    return () => clearTimeout(timer);
  }, [input]);

  return (
    <AnimatePresence>
      {unlocked && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] font-mono text-sm text-neon-green bg-dark-card border border-neon-green px-5 py-3 rounded shadow-neon-green"
        >
          &gt; System override accepted. Let&apos;s build something together.
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EasterEgg;
