import {createBrowserRouter} from "react-router-dom";
import {HomePage, RegistrationPage} from "../pages";
import {RootLayout} from "./RootLayout.tsx";
import {RootErrorBoundary} from "./RootErrorBoundary.tsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RootErrorBoundary/>,

    children: [
      {
        index: true,
        element: <HomePage />,
      },

      {
        path: "reg",
        element: <RegistrationPage />,
        // action: registrationAction,
      },
    ],
  },
])