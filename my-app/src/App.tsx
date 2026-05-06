import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './companent/Home';
import Location from "./companent/Location";
import About from "./companent/About"

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Location />,
      children: [
        { path: "/", element: <Home /> },
         { path: "About", element: <About /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default App;
