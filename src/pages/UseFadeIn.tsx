import { useFadeIn } from "../hooks/use-fade-in";

const UseFadeIn = () => {
  const fadeInH1 = useFadeIn<HTMLDivElement>();
  const fadeInH2 = useFadeIn<HTMLDivElement>(2, 1);
  const fadeInH3 = useFadeIn<HTMLDivElement>(3, 2);
  const fadeInH4 = useFadeIn<HTMLDivElement>(4, 3);
  const fadeInH5 = useFadeIn<HTMLDivElement>(5, 4);
  return (
    <div>
      <h1 {...fadeInH1}>もし君を失ったとしたなら</h1>
      <h1 {...fadeInH2}>星になって</h1>
      <h1 {...fadeInH3}>君を照らすだろう</h1>
      <h1 {...fadeInH4}>笑顔も涙に濡れてる夜も</h1>
      <h1 {...fadeInH5}>いつもいつでも傍にいるよ</h1>
    </div>
  );
};

export default UseFadeIn;
