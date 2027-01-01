// Consumidor: A aplicação deve carregar menu com os dados vindos da api e permitir ao user selecionar os items que quer e criar uma encomenda que a cozinha irá visualizar.
// A rota para acesso deve estar protegida ao role consumidor.

import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import Foods from "../components/foods/Foods";
import { createOrder} from "../http";

export default function Consumer() {
    const { user } = useAuth();
    const [availableFoods, setAvailableFoods] = useState([]);
    const [userFoods, setUserFoods] = useState([]);
    const [orderMessage, setOrderMessage] = useState("");
    const [orderError, setOrderError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (user?.role !== "consumer") return;

        async function fetchFoods() {
            let response;
            try {
                response = await fetch("http://localhost:3000/foods");
            } catch (err) {
                console.error("Erro ao carregar pratos:", err);
                return;
            }

            if (!response.ok) return;

            let foods;
            try {
                const data = await response.json();
                foods = data.foods;
            } catch (err) {
                console.error("Erro ao carregar pratos:", err);
                return;
            }

            setAvailableFoods(foods || []);
        }
        fetchFoods();
    }, [user?.role]);


//////////////////////////////////////////////////////////////////////////////
    // Ao clicar num dos pratos disponiveis, adiciona-o (sem duplicar) ao userFoods
    function updateVisualUserFoods(selectedFood) {
        setUserFoods((prevFoods) => {
            if (prevFoods.some((food) => food.id === selectedFood.id)) {
                return prevFoods;
            }
            return [selectedFood, ...prevFoods];
        });
    }
//////////////////////////////////////////////////////////////////////////////



//////////////////////////////////////////////////////////////////////////////
  // Ao clicar num prato escolhido, remove-o 
    function removeFood(selectedFood) {
        setUserFoods((prevFoods) =>
            prevFoods.filter((food) => food.id !== selectedFood.id)
        );
    }
//////////////////////////////////////////////////////////////////////////////





// Preço total dos pratos escolhidos
const totalPrice =userFoods.reduce(
    (sum, food)=>sum+Number(food.price||0),0);



// Usa os pratos escolhidos e cria o pedido para a cozinha/owner
async function handleCreateOrder(){
    if (userFoods.length===0||isSubmitting) return;
    setOrderMessage("");
    setOrderError("");
    setIsSubmitting(true);


    try{
        const data=await createOrder({
            customerName:user.name,
            items:userFoods,
            total:totalPrice,
        });

        setOrderMessage(data.message||"Pedido efectuado com sucesso!");
        setUserFoods([]);
    }
    catch (err) {
        setOrderError(
            err.message || "Erro ao efetuar o pedido!");
    } finally {
        setIsSubmitting(false);    }
}





// Apenas clientes têm acesso a esta pagina. 
    if (user?.role !== "consumer") {
        return <div>Acesso restrito apenas ao consumidor.</div>;
    }

    return (
        <div>
            <h1>Página do Consumidor</h1>
            <p>Bem-vindo, {user.name}!</p>

{/* Area pratos escolhidos */}
        <Foods
        title="Pratos Escolhidos"
        fallbackText="Ainda não existem pratos escolhidos pelo user"
        foods={userFoods}
        onSelectFood={removeFood}
        />

{/* Area preço total e botão efectuar pedido */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 my-3 p-3 rounded border border-info-subtle">
            <p className="mb-0 fs-5 fw-bold">
                Total dos pratos selecionados: {totalPrice.toFixed(2)} €
            </p>
            <button
                type="button"
                className="btn btn-success"
                disabled={userFoods.length === 0 || isSubmitting}
                onClick={handleCreateOrder}
            >
                {isSubmitting ? "A enviar..." : "Efetuar Pedido"}
            </button>
        </div>

        {orderMessage && <p className="text-success fw-bold">{orderMessage}</p>}
        {orderError && <p className="text-danger fw-bold">{orderError}</p>}


{/* Area pratos disponiveis */}
        <Foods foods={availableFoods}
        title="Pratos disponíveis para escolher"
        fallbackText="Não existem pratos disponíveis!"
        onSelectFood={updateVisualUserFoods}
        groupByCategory/>
        </div>
    );
}