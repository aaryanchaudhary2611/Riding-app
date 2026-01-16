import React, {useContext} from "react";
import { BrowserRouter , Routes,Route,Navigate } from "react-router-dom";
import UserLogin from "../pages/UserLogin";
import UseDashborad from "../pages/UserDashboard";
import DriverDashboard from "../pages/DriverDashboard";
import DriverLogin from "../pages/DriverLogin";
import { AuthContext } from "../context/AuthContext";
import UserRegister from "../pages/UserRegister";
import DriverRegister from "../pages/DriverRegister";

const ProtectedRoute = ({children, allowedRole}) => {
    const{user, role} = useContext(AuthContext);
    if(!user || role !==allowedRole){
        return <Navigate to={`/${allowedRole}-login`} />
    }
    return children;
}

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/user-register" element={<UserRegister />} />
                <Route path="/driver-register" element={<DriverRegister />} />
                <Route path="/user-login" element = {<UserLogin/>} />
                <Route
                    path="/user-dashboard"
                    element={
                        <ProtectedRoute allowedRole="user">
                            <UseDashborad/>
                        </ProtectedRoute>
                        }
                />

                <Route path="/driver-login" element = {<DriverLogin/>} />
                <Route
                    path="/driver-dashboard"
                    element = {
                        <ProtectedRoute allowedRole="driver">
                            <DriverDashboard/>
                        </ProtectedRoute>
                    }
                />
                <Route path="*" element={<Navigate to="/user-register"/>} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRouter;