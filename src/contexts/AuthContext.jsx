import { createContext, useContext, useState } from "react";
 
export const AuthContext = createContext(null);
 
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user") ?? "null")
  );
 
  const login = async(credentials) => {
    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
      });
      if (!response.ok) return false; // 422 = credenciais inválidas
 
      const data = await response.json(); // { name, role }
      setUser(data);
      localStorage.setItem("user",JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  };

  // logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };
 
  return (

    // funçoes que vão ser expandidas apos o login, pode incluir o dark mode
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
 
export const useAuth = () => useContext(AuthContext);
 