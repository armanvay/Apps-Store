import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router/dom";
import { router } from './Router/Router';
import ContextApi from './Components/CotextApi/ContextApi';
import { ToastContainer } from 'react-toastify';










createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContextApi>
      <RouterProvider router={router}></RouterProvider>
      <ToastContainer />
    </ContextApi>
  </StrictMode>,
);
