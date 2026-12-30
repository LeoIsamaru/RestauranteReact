import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Homepage(){
const location=useLocation();
const message=location.state?.message;
const {logout, user}=useAuth();

console.log(message);


    return (

    <div>
        {message && <div>{message}</div>}

        <h6>As minhas funcionalidades</h6>

        {/* Criar novos users do restaurante (apenas para owner):        */}
        <Link to="/registo">Registo</Link><br/>
        
        
        {/* Pagina Consumer menu (apenas para consumer) */}
        {user?.role === "consumer" && (
            <>
                <Link to="/consumer">Menu - Consumer</Link> <br/>
            </>       
        )}


        {/* Pagina geral (apenas para owner): */}
        {user?.role === "owner" && (
          <>
            <Link to="/owner">Gestão de Menu - Gestor</Link> <br/>
          </>
        )}


        {/* Pagina Cozinha (para kitchenstaff ou owner): */}
        {(user?.role === "kitchenstaff" || user?.role === "owner") && (
          <>
            <Link to="/kitchen">Cozinha - Kitchen Staff</Link> <br/>
          </>
        )}




        {/* Quando o owner faz login */}
        {!user ? (
        <div>
            <Link to="/owner">Login - Owner/Staff</Link> <br />
        </div>
        ) : (
            <div>
        <button onClick={logout}>Logout</button>
        {/* {user.role == 'owner' &&
            <div>
                <Link to="/content">Conteúdo</Link> <br />
            </div>
        } */}
            </div>  
    )}

    </div>)
}