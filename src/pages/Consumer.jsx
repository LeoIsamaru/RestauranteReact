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
    const [userOrders, setUserOrders] = useState([]);
    const [showOrdersModal, setShowOrdersModal] = useState(false);
    const [ordersLoading, setOrdersLoading] = useState(false);
    const [ordersError, setOrdersError] = useState("");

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


// Carrega os pedidos do user atual (para mostrar no modal)
async function loadUserOrders() {
    setOrdersLoading(true);
    setOrdersError("");

    try {
        const response = await fetch("http://localhost:3000/orders");

        console.log("Resposta da API:", response.status);

        if (!response.ok) {
            throw new Error("Erro ao carregar encomendas.");
        }

        const data = await response.json();

        console.log("Dados recebidos:", data);

        const orders = data.orders || [];

        const filteredOrders = orders.filter(
            order => order.customerName === user.name
        );

        console.log("Encomendas do utilizador:", filteredOrders);

        setUserOrders(filteredOrders);

    } catch (err) {
        console.error("Erro:", err);
        setOrdersError(err.message || "Erro ao carregar encomendas.");
    } finally {
        setOrdersLoading(false);
    }
}


// Apenas clientes têm acesso a esta pagina. 
    if (user?.role !== "consumer") {
        return <div>Acesso restrito apenas ao consumidor.</div>;
    }

    return (
        <div>        
            {/* Bloco de boas-vindas e botão para mostrar pedidos do user atual */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
            <p p className="mb-0 fs-5 fw-bold">Bem-vindo, {user.name}!</p>


{/* Botão para mostrar os pedidos efetuados pelo user atual.
Abre como modal, com os detalhes de cada pedido (items, preço total, estado do pedido e data/hora do pedido). */}
                <button type="button" class="btn btn-primary"  onClick={() => {
                console.log("Botão clicado!");
                setShowOrdersModal(true);
                loadUserOrders();
                    }}
                    >
                    Encomendas de {user.name}
                </button>
            </div>


{/* Modal do botão acima, com os detalhes de cada pedido (items, preço total, estado do pedido e data/hora do pedido */}
{showOrdersModal && (
    <div
        className="modal d-block orders-modal"
        tabIndex="-1"
        style={{ backgroundColor: "rgba(0,0,0,0.6)" }}

    >
        <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content">

                <div className="modal-header">
                    <h5 className="modal-title">
                        Encomendas de {user.name}
                    </h5>

                    <button
                        type="button"
                        className="btn-close"
                        onClick={() => setShowOrdersModal(false)}
                    />
                </div>

                <div className="modal-body">

                    {ordersLoading && (
                        <p className="orders-loading">A carregar encomendas...</p>
                    )}

                    {ordersError && (
                        <p className="orders-error">{ordersError}</p>
                    )}

                    {!ordersLoading && !ordersError && userOrders.length === 0 && (
                        <p className="orders-empty">Ainda não existem encomendas registadas.</p>
                    )}

                    {!ordersLoading && userOrders.map(order => (
                        <div
                            key={order.id}
                            className="card order-card mb-3"
                        >
                            <div className="card-body">

                                <h6 className="card-title">
                                    Encomenda #{order.id}
                                </h6>

                                <p>
                                    <strong>Estado:</strong>{" "}
                                      <span className={`order-status status-${order.status}`}>
                                    {order.status}</span>
                                </p>

                                <p>
                                    <strong>Data:</strong>{" "}
                                    {order.createdAt
                                        ? new Date(order.createdAt).toLocaleString("pt-PT")
                                        : "Data indisponível"}
                                </p>

                                <strong>Pratos:</strong>

                                <ul>
                                    {(order.items || []).map((item, index) => (
                                        <li key={`${order.id}-${item.id}-${index}`}>
                                            {item.title} -{" "}
                                            {Number(item.price || 0).toFixed(2)} €
                                        </li>
                                    ))}
                                </ul>

                                <p className="fw-bold mb-0">
                                    Total:{" "}
                                    {Number(order.total || 0).toFixed(2)} €
                                </p>

                            </div>
                        </div>
                    ))}

                </div>

                <div className="modal-footer">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setShowOrdersModal(false)}
                    >
                        Fechar
                    </button>
                </div>

            </div>
        </div>
    </div>
)}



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