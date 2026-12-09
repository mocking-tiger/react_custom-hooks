export const useConfirm = (message = "", callback: () => void) => {
  const confirmAction = () => {
    if (window.confirm(message)) {
      callback();
    }
  };
  return confirmAction;
};
