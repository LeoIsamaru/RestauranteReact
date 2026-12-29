import { useState, useContext } from "react";
import { Link,useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

export default function Signup() {
const [passMatch, setPassMatch] = useState(true);
const [error, setError] = useState("");
const navigate=useNavigate();

  // Ajusta ao que o AuthContext exporta
  const { user } = useContext(AuthContext);
  const isOwner = user?.role === "owner";

async function registUser(event){
  event.preventDefault();

  // recebemos os dados do form
  const formData = new FormData(event.target);
 
  // fazemos as validações de frontend
  if (formData.get("password") !== formData.get("passwordConfirmation")) {
setPassMatch(false);
return;
  }
    setPassMatch(true);
    setError("");

// enviamos para a API para registar no servidor
// criar o objeto
  const newUser = {
name: formData.get("name"),
email: formData.get("email"),
password: formData.get("password"),
termsAndConditions: true,
// se o user que está a criar o novo user é owner, então pode escolher o role do novo user, senão é sempre consumidor
role: isOwner ? formData.get("role") : "consumer",
};

  try{
    const response = await fetch("http://localhost:3000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    if(!response.ok) {
      throw new Error("Falha no registo");
    }

    navigate("/", { state: { message: "User adicionado com sucesso!" } });
  } catch(error) {
    console.error(error.message);
    setError("Falha no registo");
  }
}



  return (
    <div>
      <h6>Registo de Users</h6>
      <form onSubmit={registUser}>
        {/* Nome */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Nome</label>
          <input name="name" id="name" type="text" className="form-control" required />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input name="email" id="email" type="email" className="form-control" required />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input name="password" id="password" type="password" className="form-control" required />
        </div>

        {/* Confirmar Password */}
        <div className="mb-3">
          <label htmlFor="passwordConfirmation" className="form-label">
            Confirme a pass:
          </label>
          <input
            name="passwordConfirmation"
            id="passwordConfirmation"
            type="password"
            className="form-control"
            required
          />
        </div>
        {!passMatch && (
          <p className="text-danger text-start">
            Atenção que as passwords não coincidem
          </p>
        )}

        {/* Só o dono vê: escolhe o cargo do empregado que está a criar */}
        {isOwner && (
          <div className="mb-3">
            <label htmlFor="role" className="form-label">Cargo</label>
            <select name="role" id="role" className="form-select" defaultValue="kitchenstaff">
              <option value="kitchenstaff">Cozinheiro</option>
              <option value="floorstaff">Empregado de mesa</option>
              <option value="office">Pessoal de escritório</option>
            </select>
          </div>
        )}

        {/* Quem não está autenticado pode ir ao login */}
        {!user && (
          <p>
            <Link to="/login">Login - Owner/Staff</Link>
          </p>
        )}

        {/* Termos e condições (obrigatório para registo) */}
        <div className="mb-3 form-check">
          <input required type="checkbox" className="form-check-input" id="terms" />
          <label className="form-check-label" htmlFor="terms">
            Aceito os termos e condições
          </label>
        </div>

        {error && <p className="text-danger">{error}</p>}

        <button type="submit" className="btn btn-success">
          Confirmar Registo
        </button>
      </form>
    </div>
  );
}