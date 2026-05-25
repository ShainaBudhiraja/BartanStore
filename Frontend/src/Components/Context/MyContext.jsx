import { createContext, useState } from "react";

const MyContext = createContext();
export const MyProvider = ({ children }) => {
    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("currentUser")) || null
    );
    const login = (userData) => {
        setUser(userData);
        localStorage.setItem(
            "currentUser",
            JSON.stringify(userData)
        );
    };

    const logout = () => {

        setUser(null);

        localStorage.removeItem("currentUser");

        localStorage.removeItem("token");
    };

    return (
        <MyContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >
            {children}
        </MyContext.Provider>
    );
};

export default MyContext;