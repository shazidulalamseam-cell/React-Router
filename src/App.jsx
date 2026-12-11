
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./Components/root";
import Homepage from "./Pages/homepage";
import Aboutpage from "./Pages/aboutpage";
 
import Contact from "./Pages/contact";

const router = createBrowserRouter([
  {
    path: "/",
    element:<Root/>,

    children:[
      {
         index : true,
         element:<Homepage/>,

      },
      {
         path :"/about",
         element:<Aboutpage/>,

      },
      {
         path :"/login",
         element:<Contact/>,

      },
    ]

  },


]);

const App = () => {
  return <RouterProvider router={router} />
}

export default App