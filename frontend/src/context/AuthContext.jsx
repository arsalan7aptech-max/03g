import axios from "axios";
import { useContext,useState,useEffect,createContext } from "react";

 const AuthContext = createContext();

export function AuthProvider({ children }){
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkAuth = async () => {
        try {
            const response = await axios.get("http://localhost:3000/api/check", {
                withCredentials: true
            });
            setUser(response.data);
        } catch (error) {
            console.error("Error checking authentication:", error);
            setUser(null);
        }finally{
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            setLoading(true);
            await axios.post("http://localhost:3000/api/logout", {}, {
                withCredentials: true
            });
            setUser(null);
        } catch (error) {
            console.error("Error logging out:", error);
        }finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser, checkAuth, loading, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = ()=> useContext(AuthContext);