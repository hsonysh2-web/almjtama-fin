import React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./ui/i18n";
import App from "./ui/App";
import Home from "./ui/Home";
import SectionPage from "./ui/SectionPage";
import ArticleDetails from "./ui/ArticleDetails";

declare global {
  interface Window { onGoogleSignIn: any; }
}

const router = createBrowserRouter([
  { path: "/", element: <App />, children: [
    { index: true, element: <Home /> },
    { path: "section/:key", element: <SectionPage /> },
    { path: "article/:id", element: <ArticleDetails /> },
    { path: "dashboard", element: <div className='container'><h2>لوحة التحكم</h2><p>أضف مكوّن اللوحة لاحقًا.</p></div> }
  ]}
]);

const root = createRoot(document.getElementById("root")!);
root.render(<RouterProvider router={router} />);
