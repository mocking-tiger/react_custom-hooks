import { useScroll } from "../hooks/use-scroll";

const UseScroll = () => {
  const { y } = useScroll();

  return (
    <div style={{ height: "1000vh" }}>
      <h1 style={{ position: "fixed", color: y > 100 ? "blue" : "red" }}>
        人は涙見せずに大人になれない
      </h1>
    </div>
  );
};

export default UseScroll;
