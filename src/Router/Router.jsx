import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Page/Home";
import Login from "../Account/Login/Login";
import Registration from "../Account/Registration/Registration";
import Details from "../Page/DetailsPage/Details";
import JobApply from "../Page/Apply/JobApply";
import PrivateRoute from "../Private/PrivateRoute";
import MyApplication from "../Page/MyApplication/MyApplication";
import JobForm from "../Page/JobForm/JobForm";
import MyPostedJobs from "../Page/MyPostedJobs/MyPostedJobs";
import ViewPostedApplications from "../Page/ViewPostedApplications/ViewPostedApplications";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children:[
        {index:true, element:<Home></Home>},
        {path:"login", element:<Login></Login>},
        {path:"signup", element:<Registration></Registration>},
        {
          path:"details/:id", 
          element:<Details></Details>,
          loader:({params})=>fetch(`http://localhost:3000/job/${params.id}`)
        },

        {
          path:"job-apply/:id", element:<PrivateRoute><JobApply></JobApply></PrivateRoute>
        },
        {path:"myapplication", element: <PrivateRoute><MyApplication></MyApplication></PrivateRoute>},
        {path:"job-form", element: <PrivateRoute><JobForm></JobForm></PrivateRoute>},
        {path:"my-posted-jobs", element: <PrivateRoute><MyPostedJobs></MyPostedJobs></PrivateRoute>},
        {path:"view-applications/:id", element: <PrivateRoute><ViewPostedApplications></ViewPostedApplications></PrivateRoute>, 
          loader:({params})=>fetch(`http://localhost:3000/application/job/${params.id}`)
          },
    ]
  },
]);

export default router