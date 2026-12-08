import { useClick } from "../hooks/use-click";

const UseClick = () => {
  //   動作テスト
  //   const inputRef = useRef<HTMLInputElement | null>(null);
  //   setTimeout(() => {
  //     if (inputRef.current) {
  //       inputRef.current.focus();
  //     }
  //   }, 1000);
  const continueTokyoDrift = () => {
    alert("How they live in Tokyo");
  };
  const title = useClick(continueTokyoDrift);

  return (
    <div>
      {/* <input ref={inputRef} placeholder="クリックしてみてください" /> */}
      <h1 ref={title}>I wonder if you know</h1>
    </div>
  );
};

export default UseClick;
