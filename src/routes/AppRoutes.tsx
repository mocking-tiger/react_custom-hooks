import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import UseInput from "../pages/UseInput";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/use-input" element={<UseInput />} />
    </Routes>
  );
};
