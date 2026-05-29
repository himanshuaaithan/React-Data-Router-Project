import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import Navbar from "../components/Navbar";
import About from "../pages/About";
import Contect from "../pages/Contect";
import Service from "../pages/Service";
import MainLayot from "../Layout/MainLayot";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Auth from "../Layout/Auth";
import Cart from "../pages/Cart";



export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayot />,

        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "contect",
                element: <Contect />
            },
            {
                path: "service",
                element: <Service />
            },
            {
                path:"cart",
                element: <Cart/>
            }
        ]
    },
    {
        path:"/auth",
        element:<Auth/>,

        children:[
            {
                path:"register",
                element:<Register/>
            },
            {
                path:"login",
                element:<Login/>
            }
        ]
    }

])