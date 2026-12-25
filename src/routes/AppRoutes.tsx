import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage";
import UseInput from "../pages/UseInput";
import UseTabs from "../pages/UseTabs";
import UseTitle from "../pages/UseTitle";
import UseClick from "../pages/UseClick";
import UseConfirm from "../pages/UseConfirm";
import UsePreventLeave from "../pages/UsePreventLeave";
import UseBeforeLeave from "../pages/UseBeforeLeave";
import UseFadeIn from "../pages/UseFadeIn";
import UseNetwork from "../pages/UseNetwork";
import UseScroll from "../pages/UseScroll";
import UseFullScreen from "../pages/UseFullScreen";
import UseNotification from "../pages/UseNotification";
import UseAxios from "../pages/UseAxios";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/use-input" element={<UseInput />} />
      <Route path="/use-tabs" element={<UseTabs />} />
      <Route path="/use-title" element={<UseTitle />} />
      <Route path="/use-click" element={<UseClick />} />
      <Route path="/use-confirm" element={<UseConfirm />} />
      <Route path="/use-prevent-leave" element={<UsePreventLeave />} />
      <Route path="/use-before-leave" element={<UseBeforeLeave />} />
      <Route path="/use-fade-in" element={<UseFadeIn />} />
      <Route path="/use-network" element={<UseNetwork />} />
      <Route path="/use-scroll" element={<UseScroll />} />
      <Route path="/use-full-screen" element={<UseFullScreen />} />
      <Route path="/use-notification" element={<UseNotification />} />
      <Route path="/use-axios" element={<UseAxios />} />
    </Routes>
  );
};
