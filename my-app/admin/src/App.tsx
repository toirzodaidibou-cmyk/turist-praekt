import React from "react";
import { RouterProvider } from "react-router-dom";
import { adminRouter } from "./router/adminRouter";

const App = () => {
  return <RouterProvider router={adminRouter} />;
};

export default App;
