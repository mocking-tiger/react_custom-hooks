import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import UseInput from "../pages/UseInput";
import UseTabs from "../pages/UseTabs";
import UseTitle from "../pages/UseTitle";
import UseClick from "../pages/UseClick";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/use-input" element={<UseInput />} />
      <Route path="/use-tabs" element={<UseTabs />} />
      <Route path="/use-title" element={<UseTitle />} />
      <Route path="/use-click" element={<UseClick />} />
    </Routes>
  );
};
