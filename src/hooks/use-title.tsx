import { useEffect, useState } from "react";

export const useTitle = (initialTitle: string) => {
  const [title, setTitle] = useState(initialTitle);

  useEffect(() => {
    document.title = initialTitle;
  }, [initialTitle]);

  return setTitle;
};
