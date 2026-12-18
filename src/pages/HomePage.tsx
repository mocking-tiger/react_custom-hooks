import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div>
      <h1>使えるカスタムフック</h1>
      <div className="custom-hooks">
        <Link to="/use-input">1. useInput</Link>
        <Link to="/use-tabs">2. useTabs</Link>
        <Link to="/use-title">3. useTitle</Link>
        <Link to="/use-click">4. useClick</Link>
        <Link to="/use-confirm">5. useConfirm</Link>
        <Link to="/use-prevent-leave">6. usePreventLeave</Link>
        <Link to="/use-before-leave">6. useBeforeLeave</Link>
        <Link to="/use-fade-in">6. useFadeIn</Link>
        <Link to="/use-network">6. useNetwork</Link>
      </div>
    </div>
  );
};

export default HomePage;
