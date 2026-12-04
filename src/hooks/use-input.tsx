import { useState } from "react";

export const useInput = (initialValue: string, validator: unknown) => {
  const [value, setValue] = useState(initialValue);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // 分割代入で「const value = e.target.value;」と同じ意味になる
    const {
      target: { value },
    } = e;

    let willUpdate = true;

    if (typeof validator === "function") {
      willUpdate = validator(value);
    }

    if (willUpdate) {
      setValue(value);
    }
  };

  return { value, onChange };
};
