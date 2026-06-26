import { useEffect, useRef } from 'react';

export const useScrollTrigger = (options = {}) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-up');
      }
    }, {
      threshold: 0.1,
      ...options,
    });

    observer.observe(elementRef.current);

    return () => observer.disconnect();
  }, [options]);

  return elementRef;
};

export const useMousePosition = () => {
  const [mousePosition, setMousePosition] = (typeof window !== 'undefined' && require('react').useState) 
    ? require('react').useState({ x: 0, y: 0 })
    : { x: 0, y: 0 };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return mousePosition;
};
