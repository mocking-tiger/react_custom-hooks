import { useEffect, useRef } from "react";

export const useFadeIn = <T extends HTMLElement>(
  duration: number = 1,
  delay: number = 0,
) => {
  const element = useRef<T>(null);
  useEffect(() => {
    if (element.current) {
      element.current.style.transition = `opacity ${duration}s ease-in-out ${delay}s`;
      element.current.style.opacity = "1";
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return {
    ref: element,
    style: {
      opacity: 0,
      transition: `opacity ${duration}s ease-in-out ${delay}s`,
    },
  };
};
