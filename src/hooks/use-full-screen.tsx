import { useRef } from "react";

export const useFullScreen = () => {
  const el = useRef<HTMLImageElement>(null);

  const triggerFull = () => {
    if (el.current) {
      el.current.requestFullscreen();
    }
  };

  return { el, triggerFull };
};
