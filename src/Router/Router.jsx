import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import HomePage from "../Pages/HomePage/HomePage";
import Apps from "../Pages/Apps/Apps";
import InstallPage from "../Pages/InstallPage/InstallPage";
import AppDetais from "../Pages/AppsDetais/AppDetais";
import Dasbord from "../Components/Dasbord/Dasbord";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "/apps", Component: Apps },
      { path: "/installApps", Component: InstallPage },
      { path: "/apps/:id", Component: AppDetais },
      { path: "/dasbord", Component: Dasbord },
    ],
    
  },
]);


