// Consumidor: A aplicação deve carregar menu com os dados vindos da api e permitir ao user selecionar os items que quer e criar uma encomenda que a cozinha irá visualizar.
// A rota para acesso deve estar protegida ao role consumidor.

import { useEffect,useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import Foods from "../components/foods/Foods"

export default function Consumer() {
    const { user } = useAuth();
    const [availableFoods,setAvailableFoods]=useState([]);
    const [userFoods, setUserFoods]=useState([]);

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



// Apenas clientes têm acesso a esta pagina. 
    if (user?.role !== "consumer") {
        return <div>Acesso restrito apenas ao consumidor.</div>;
    }

    return (
        <div>
            <h1>Página do Consumidor</h1>
            <p>Bem-vindo, {user.name}!</p>

        <Foods
        title="Pratos Escolhidos"
        fallbackText="Ainda não existem pratos escolhidos pelo user"
        foods={userFoods}
        onSelectFood={removeFood}
        />

        <Foods foods={availableFoods}
        title="Pratos disponíveis para escolher"
        fallbackText="Não existem pratos disponíveis!"
        onSelectFood={updateVisualUserFoods}/>
        </div>
    );
}