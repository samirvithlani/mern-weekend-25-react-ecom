import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HeaderComponnet } from "../components/header/HeaderComponnet";

const router = createBrowserRouter([

    {
        path:"/login",
        element:<h1>LOGIN</h1>
    },
    {
        path:"/user",
        element:<HeaderComponnet/>,
        children:[
            {
                path:"shop",
                element:<h1>SHOP COMPONNET</h1>
            }
        ]
    },
    {
        path:"/admin",
        element:<h1>ADMIN NAVBAR</h1>,
        children:[]

    }


])
const AppRoutes = ()=>{
    return <>
        <RouterProvider router={router}></RouterProvider>
    </>
}
export default AppRoutes