import React, {createContext, useState, useContext, useEffect} from "react";

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null);

    useEffect(()=>{
        const storedUser = localStorage.getItem("user");
        const storedRole = localStorage.getItem("role");
        if(storedUser && storedRole){
            setUser(JSON.parse(storedUser));
            setRole(storedRole);
        }
    },[]);

    const login = (userData,role) => {
        setUser(userData);
        setRole(role);
        localStorage.setItem("user",JSON.stringify(userData));
        localStorage.setItem("role",role);
    };

    const logout = () => {
        setUser(null);
        setRole(null);
        localStorage.removeItem("user");
        localStorage.removeItem("role");
    };

    return (
        <AuthContext.Provider value={{user, role,login,logout}}>
            {children}
        </AuthContext.Provider>
    );
};
