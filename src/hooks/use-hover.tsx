import { useEffect, useRef } from "react";

export const useHover = (onHover: () => void) => {
  const element = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const currentElement = element.current;
    if (currentElement) {
      currentElement.addEventListener("mouseenter", onHover);
    }

    return () => {
      if (currentElement) {
        currentElement.removeEventListener("mouseenter", onHover);
      }
    };
  }, [onHover]);
  return element;
};
