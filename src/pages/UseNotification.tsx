import { useNotification } from "../hooks/use-notification";

const UseNotification = () => {
  const triggerNotif = useNotification("君を探すよ", {
    body: "それしかできない",
  });
  return (
    <div>
      <button onClick={triggerNotif}>記憶の中で</button>
    </div>
  );
};

export default UseNotification;
