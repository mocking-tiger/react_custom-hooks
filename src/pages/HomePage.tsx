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
        <Link to="/use-before-leave">7. useBeforeLeave</Link>
        <Link to="/use-fade-in">8. useFadeIn</Link>
        <Link to="/use-network">9. useNetwork</Link>
        <Link to="/use-scroll">10. useScroll</Link>
        <Link to="/use-full-screen">11. useFullScreen</Link>
        <Link to="/use-notification">12. useNotification</Link>
        <Link to="/use-axios">13. useAxios</Link>
      </div>
    </div>
  );
};

export default HomePage;
