import { useBeforeLeave } from "../hooks/use-before-leave";

const UseBeforeLeave = () => {
  const handleBeforeLeave = () => alert("夢はもう見ないのかい？");
  useBeforeLeave(handleBeforeLeave);
  return (
    <div>
      <h1>UseBeforeLeave</h1>
    </div>
  );
};

export default UseBeforeLeave;
