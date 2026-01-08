import { useState, useEffect } from 'react';
import svgPaths from "../../imports/svg-4qinmibi6a";

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-[60px] h-[60px] md:w-[80px] md:h-[80px] z-50 hover:scale-110 transition-transform rounded-full"
          aria-label="Scroll to top"
        >
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 80 80">
            <circle cx="40" cy="40" fill="black" fillOpacity="0.6" r="40" />
            <path d={svgPaths.p286fba70} fill="white" />
          </svg>
        </button>
      )}
    </>
  );
}
