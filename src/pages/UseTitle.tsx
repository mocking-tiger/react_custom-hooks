import { useTitle } from "../hooks/use-title";

const UseTitle = () => {
  const titleUpdater = useTitle("読み込み中...");
  setTimeout(() => titleUpdater("湘南MyLove"), 2000);

  return (
    <div>
      <h1>江ノ島が雨に泣いてる</h1>
      <h1>八月の波間に恋が砕けた</h1>
      <h1>君の目の中に青い夢を見た</h1>
      <h1>あの日を全てこの胸に</h1>
    </div>
  );
};

export default UseTitle;
