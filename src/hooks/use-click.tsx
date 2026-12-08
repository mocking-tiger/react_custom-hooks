import { useEffect, useRef } from "react";

export const useClick = (onClick: () => void) => {
  const element = useRef<HTMLHeadingElement | null>(null);
  useEffect(() => {
    const currentElement = element.current;
    if (currentElement) {
      currentElement.addEventListener("click", onClick);
    }

    // コンポーネントがアンマウントされるときにイベントリスナーを削除する
    return () => {
      if (currentElement) {
        // current.elementにすると、useEffectの始めと終わりでの
        // 参照しているオブジェクトが異なる可能性があるので
        // 変数に入れて扱う
        currentElement.removeEventListener("click", onClick);
      }
    };
  }, [onClick]);

  return element;
};
