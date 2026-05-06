import { createBrowserRouter } from "react-router-dom";
import UserLayout from "../layout/UserLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Places from "../pages/Places";
import PlaceDetails from "../pages/PlaceDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <UserLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "places",
        element: <Places />,
      },
      {
        path: "places/:id",
        element: <PlaceDetails />,
      },
    ],
  },
]);
