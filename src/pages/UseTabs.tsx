import { useTabs } from "../hooks/use-tabs";

const contents = [
  {
    tab: "ポートフォリオ",
    content: "ポートフォリオの内容です。",
  },
  {
    tab: "職務経歴書",
    content: "職務経歴書の内容です。",
  },
];

const UseTabs = () => {
  const { currentItem, changeItem } = useTabs(0, contents);
  return (
    <div>
      {contents.map((item, index) => (
        <div key={index}>
          <button onClick={() => changeItem(index)}>{item.tab}</button>
        </div>
      ))}
      {currentItem.content}
    </div>
  );
};

export default UseTabs;
