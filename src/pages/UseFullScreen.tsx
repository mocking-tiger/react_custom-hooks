import { useFullScreen } from "../hooks/use-full-screen";

const UseFullScreen = () => {
  const { el, triggerFull } = useFullScreen();
  return (
    <div>
      <img
        ref={el}
        src="https://i.ibb.co/R6RwNxx/grape.jpg"
        alt="grape"
        width="250"
      />
      <button onClick={triggerFull}>おおきくなれ もえ もえ きゅん</button>
    </div>
  );
};

export default UseFullScreen;
