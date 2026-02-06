import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "./layout/Mainlayout";
import Home from "./page/home/Home";
import User from "./page/user/User";
import About from "./page/about/About";

const router = createBrowserRouter([
  {
    path: "/",
    element:<Mainlayout></Mainlayout>,
    children:[

        {
            index:true,
            element:<Home></Home>,
        },
        {
            path:"user",
            element:<User></User>,
        },
        {
            path:"about",
            element:<About></About>,
        },
    ]
  },
]);

export default router;