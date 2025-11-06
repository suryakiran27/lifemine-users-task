import { useRoutes } from "react-router-dom";
import App from "../App";
import { UserForm } from "../pages/addUser";
export const AppRoutes = () => {
    const routes = [
        { path: "/", element: <App /> },
        { path: "/add-user", element: <UserForm /> },
        { path: "/edit-user/:id", element: <UserForm /> },
        { path: "*", element: <h2>404 - Page Not Found</h2> }
    ]
    return useRoutes(routes)
}