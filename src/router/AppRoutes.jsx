import { createBrowserRouter, RouterProvider } from "react-router-dom";
import  HeaderComponnet from "../components/header/HeaderComponnet";
import { TransactionComponent } from "../components/TransactionComponent";
import ProtectedRoutes from "../components/ProtectedRoutes";
import { ProductComponent } from "../components/ProductComponent";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <h1>LOGIN</h1>,
  },
  {
    path: "/user",
    element: <HeaderComponnet />,
    children: [
      {
        path: "shop",
        element: <h1>SHOP COMPONNET</h1>,
      },
      {
        path:"products",
        element:<ProductComponent/>
      },
      {
        path: "trasaction",
        element: (
          <ProtectedRoutes roles={["user"]}>
            <TransactionComponent />
          </ProtectedRoutes>
        ),
      },
    ],
  },

  {
    path: "/admin",
    element: <h1>ADMIN NAVBAR</h1>,
    children: [
        {
            path:"",
            element:<h1>ADMIN DASHBOARD</h1>
        }
    ],
  },
]);
const AppRoutes = () => {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
};
export default AppRoutes;
