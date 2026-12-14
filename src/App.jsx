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
// #####################################################################
// Gerir as rotas

const routes = createBrowserRouter([
  { path: "/", 
    errorElement: <ErrorPage/>,
    element: <FrontOffice/>,
    children: [
      { path: "/", element: <Homepage /> },

// logado com role owner
      // {
      //   element: <ProtectedRoute allowedRoles={["owner"]} />,
      //   children: [{ path: "/content", element: <Owner/> }],
      // },
      // { path: "/content", element: <ContentPage /> },

      // courses apenas visivel para users com login feito
      // {
      //   element: <ProtectedRoute />,
      //   children: [{ path: "/courses", element: <CoursesList /> }],
      // },

      // {path:"/courses", element: <CoursesList/>},
      {path:'/registo', element: <Signup/>},
      {path:'/login', element: <LoginPage/>},
      { path: "/nao-autorizado", element: <LoginPage/> },






      // path antigo abaixo
      // {path:'/xmasgifts-detail/:comprador', element: <XmasGiftsDetails/>}


      // {path:'/newtouse', element: <new Page/>}
      // {path:'/lessons', element: <LessonsPage/>}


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

