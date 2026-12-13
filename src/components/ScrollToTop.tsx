import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

const showAfterPx = 400;
const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > showAfterPx);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? ('instant' as ScrollBehavior) : 'smooth',
    });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          onClick={scrollToTop}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className={`fixed right-5 bottom-5 z-40 inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-violet-400/40 bg-[#141424]/95 text-violet-200 shadow-lg shadow-black/40 backdrop-blur-sm hover:border-violet-300/60 hover:bg-[#1c1c30] hover:text-white sm:right-8 sm:bottom-8 ${focusRing}`}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
