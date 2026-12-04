import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div>
      <h1>使えるカスタムフック</h1>
      <div className="custom-hooks">
        <Link to="/use-input">1. useInput</Link>
        <Link to="/use-tabs">2. useTabs</Link>
      </div>
    </div>
  );
};

export default HomePage;
