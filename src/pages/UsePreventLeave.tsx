import { usePreventLeave } from "../hooks/use-prevent-leave";

const UsePreventLeave = () => {
  const { enablePrevent: protect, disablePrevent: unprotect } =
    usePreventLeave();
  return (
    <div>
      <button onClick={protect}>保護</button>
      <button onClick={unprotect}>保護解除</button>
    </div>
  );
};

export default UsePreventLeave;
