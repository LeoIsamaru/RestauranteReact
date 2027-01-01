import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext.jsx";


export default function LoginPage() {
    const navigate = useNavigate();
    const { login } = useAuth();



    async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const { email, password } = Object.fromEntries(formData.entries());
    
    const loggedUser = await login({ email, password });



    // redirecionamentos após o login, conforme o tipo de user
    if (loggedUser){
        if (loggedUser.role === "owner") {navigate("/owner");}
        else if (loggedUser.role === "consumer") {navigate("/consumer");}
        else if (loggedUser.role === "kitchenstaff") {navigate("/kitchen");}
        else {navigate("/");}
    } else {
        alert("User com dados inválidos!");
    }


}

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input type="email" name="email" placeholder="Email" required />
                <input type="password" name="password" placeholder="Password" required />
                <button type="submit">Entrar</button>
            </form>
            {/* Logins para copy/paste durante testes */}
            <p>owner@mail.pt</p>
            <p>consumer@mail.pt</p>
            <p>consumer2@mail.pt</p>
            <p>kitchenstaff@mail.pt</p>
        </>
    );
}
