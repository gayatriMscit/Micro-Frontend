import { importShared } from './__federation_fn_import-BMdLx5XD.js';
import { j as jsxRuntimeExports } from './jsx-runtime-CyoIsdjr.js';

const React = await importShared('react');
const {createContext,useContext,useState,useEffect} = React;

const AuthContext = createContext();
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedAuth = localStorage.getItem("isAuthenticated");
    if (storedUser && storedAuth === "true") {
      try {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Error parsing stored user data:", error);
        localStorage.removeItem("user");
        localStorage.removeItem("isAuthenticated");
      }
    }
    setLoading(false);
  }, []);
  const login = async (credentials) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      if (credentials.email === "user@example.com" && credentials.password === "password") {
        const userData = {
          id: 1,
          name: "John Doe",
          email: "user@example.com",
          role: "user"
        };
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("isAuthenticated", "true");
        return { success: true, user: userData };
      } else if (credentials.email === "admin@example.com" && credentials.password === "admin123") {
        const userData = {
          id: 2,
          name: "Admin User",
          email: "admin@example.com",
          role: "admin"
        };
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("isAuthenticated", "true");
        return { success: true, user: userData };
      } else {
        return { success: false, error: "Invalid credentials" };
      }
    } catch (error) {
      return { success: false, error: "Login failed" };
    }
  };
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");
  };
  const register = async (userData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        role: "user"
      };
      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem("user", JSON.stringify(newUser));
      localStorage.setItem("isAuthenticated", "true");
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: "Registration failed" };
    }
  };
  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    register
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AuthContext.Provider, { value, children });
};

export { AuthProvider, useAuth };
