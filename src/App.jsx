import { useState } from "react";
import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Homepage from "./pages/Homepage";
import FrontOffice from "./components/layouts/FrontOffice";
import ErrorPage from "./pages/ErrorPage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Signup from "./pages/auth/Signup";
import { AuthProvider } from "./contexts/AuthContext";
import LoginPage from "./pages/auth/Login";
import ProtectedRoute from "./components/layouts/ProtectedRoute";
import Owner from "./pages/Owner";
import Consumer from "./pages/Consumer";
import Kitchen from "./pages/Kitchen";
// #####################################################################
// Gerir as rotas

const routes = createBrowserRouter([
  { path: "/", 
    errorElement: <ErrorPage/>,
    element: <FrontOffice/>,
    children:[ 
      { path: "/", element: <Homepage /> },

      {
        element: <ProtectedRoute allowedRoles={["owner"]}/>,
        children: [{path: "/owner", element: <Owner/>}],
      },

      {
        element: <ProtectedRoute allowedRoles={["consumer"]}/>,
        children: [{path: "/consumer", element: <Consumer/>}],
      },

      {
        element: <ProtectedRoute allowedRoles={["kitchenstaff", "owner"]}/>,
        children: [{path: "/kitchen", element: <Kitchen/>}],
      },

      // {path:"/courses", element: <CoursesList/>},
      {path:'/registo', element: <Signup/>},
      {path:'/login', element: <LoginPage/>},
      { path: "/nao-autorizado", element: <LoginPage/> },
  ]}
]);
// #####################################################################

function App() {

  // const [count, setCount] = useState(0);

  return (
    <AuthProvider>
      <RouterProvider router={routes} />
    </AuthProvider>
  );
}

export default App;

