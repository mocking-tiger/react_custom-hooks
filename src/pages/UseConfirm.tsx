import { useState } from "react";
import { useConfirm } from "../hooks/use-confirm";

const UseConfirm = () => {
  const [isAction, setIsAction] = useState(0);

  const doAction = () => {
    setIsAction(1);
    setTimeout(() => {
      setIsAction(2);
    }, 2000);
  };
  const confirmAction = useConfirm("君は誰に会いたくなるんだろう", doAction);
  return (
    <div>
      <button onClick={confirmAction}>君の町に白い雪が降った時</button>
      {isAction >= 1 && <h1>雪が綺麗だねって誰に言いたくなるんだろう</h1>}
      {isAction >= 2 && <h2>僕は～～やっぱり僕は～～～あああ</h2>}
    </div>
  );
};

export default UseConfirm;
