import { createBrowserRouter } from "react-router-dom";
import Layout from "../crudoperation/components/layout/Layout";
import Home from "../crudoperation/pages/Home";
import About from "../crudoperation/pages/About";
import Contact from "../crudoperation/pages/Contact";
import Help from "../crudoperation/pages/Help";
import Login from "../crudoperation/pages/Login";
import Register from "../crudoperation/pages/Register";
import PrivateRouting from "../crudoperation/privaterouting/PrivateRouting";
import UserDashboard from "../crudoperation/dashboard/UserDashboard";
import DashboardHome from "../crudoperation/dashboard/dashboardpages/DashboardHome";
import UpdateProfile from "../crudoperation/dashboard/dashboardpages/UpdateProfile";
import Profile from "../crudoperation/dashboard/dashboardpages/Profile";
import UpadateStatus from "../crudoperation/privaterouting/UpadateStatus";
import AddNotes from "../crudoperation/dashboard/dashboardpages/AddNotes";
import AllNotes from "../crudoperation/dashboard/dashboardpages/AllNotes";
import UpdateNote from "../crudoperation/dashboard/dashboardpages/UpdateNote";

export const routes=createBrowserRouter([
    {
      path:"/",
      element:<Layout/>,
      children:[
        {
            path:"/",
            element:<UpadateStatus>
                <Home/>
            </UpadateStatus>
        },
        {
            path:"/about",
            element:<About/>
        },
        {
            path:"/contact",
            element:<Contact/>
        },
        {
            path:"/help",
            element:<Help/>
        },
        
        {
            path:"/dashboard",
            element:<PrivateRouting>
                <UserDashboard/>
            </PrivateRouting>,
            children:[
                {
                    path:"/dashboard",
                    element:<DashboardHome/>

                },
                {
                    path:"/dashboard/profile/:userid",
                    element:<Profile />

                },
                {
                   path:"/dashboard/updateprofile/:userid",
                   element:<UpdateProfile/>
                },
                
                {
                  path:"/dashboard/addnotes/:userid",
                  element:<AddNotes/>

                },
                {
                  path:"/dashboard/allnotes/:userid",
                  element:<AllNotes/>

                },

                {
                    path:"/dashboard/updatenotes/:userid/:noteid",
                    element:<UpdateNote/>
                }
            ]

        }


      ]

    },
    
     {
        path:"/login",
        element:<Login/>
    },
    {
        path:"/register",
        element:<Register/>
    }
    
])