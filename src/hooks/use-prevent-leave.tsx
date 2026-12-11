export const usePreventLeave = () => {
  // ユーザーがページを離れようとしたときに呼び出される関数
  const listener = (event: BeforeUnloadEvent) => {
    event.preventDefault();

    // カスタムメッセージは非推奨
    // event.returnValue = "瞳を閉じて君を描くよそれだけでいい";
  };

  const enablePrevent = () => window.addEventListener("beforeunload", listener);
  const disablePrevent = () =>
    window.removeEventListener("beforeunload", listener);

  return { enablePrevent, disablePrevent };
};
