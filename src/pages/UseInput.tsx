import { useInput } from "../hooks/use-input";

const UseInput = () => {
  // バリデーション条件設定
  const maxLen = (value: string) => value.length <= 10;

  // 1. そのまま取り込む
  const userKimochi = useInput("元気", maxLen);
  // 2. 分割代入で取り込む
  const { value, onChange } = userKimochi;

  return (
    <div>
      <h2>今日の気持ちどう？</h2>

      {/* 1.1. 使用例*/}
      <input
        placeholder="気持ちを入力してください"
        value={userKimochi.value}
        onChange={userKimochi.onChange}
      />

      {/* 1.2. 使用例 - フックが返却する名前がHTMLタグの属性と同じであれば分割代入ができる */}
      <input {...userKimochi} />

      {/* 2.1. 使用例 */}
      <input
        placeholder="気持ちを入力してください"
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default UseInput;
