// Cozinha: Na aplicação deve haver uma rota denominada à cozinha em que aparece uma lista dos nomes da pessoa que faz o pedido e os items que lhe correspondem.
// Na cozinha deve ser possível actualizar o estado dos pedidos para: em confecção ou entregue.

import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { fetchOrders, updateOrderStatus } from "../http";

export default function Kitchen() {
    const { user } = useAuth();
    const [orders, setOrders] =useState([]);
    const [error,setError]= useState("");
    const [loading, setLoading]=useState(true);



// Carrega os pedidos existentes
    async function loadOrders(){
        setError("");
        try {
            const data = await fetchOrders();
            setOrders(data);
        } catch (err) {
            setError(err.message || "Erro ao carregar pedidos.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (user?.role === "kitchenstaff" || user?.role === "owner") {
            loadOrders();
        }
    }, [user?.role]);


// Apoio na mudança de estado dos pedidos
    async function handleStatusChange(orderId, newStatus){
            setError("");
        try {
            const data = await updateOrderStatus(orderId, newStatus);
            setOrders((prev) =>
                prev.map((order) => (order.id === orderId ? data.order : order))
            );
        } catch (err) {
            setError(err.message || "Erro ao atualizar estado.");
        }
    }

    // Apenas os cozinheiros (ou gestor) têm acesso a esta pagina.
    if (user?.role !== "kitchenstaff" && user?.role !== "owner") {
        return <div>Acesso restrito aos cozinheiros.</div>;   
    }



        return (
<div>
<div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h1>Cozinha</h1>
                    <p className="mb-0">Bem-vindo, {user?.name}!</p>
                </div>
                <button type="button" className="btn btn-outline-light" onClick={loadOrders}>
                    Atualizar
                </button>
            </div>

            {error && <p className="text-danger">{error}</p>}
            {loading && <p>A carregar pedidos...</p>}

            {!loading && orders.length === 0 && (
                <p>Ainda não existem pedidos registados.</p>
            )}

            <div className="owner-grid">
                {orders.map((order) => (
                    <div key={order.id} className="card owner-card shadow-sm h-100">
                        <div className="card-body d-flex flex-column justify-content-between">
                            <div>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <h5 className="card-title mb-0">Cliente: {order.customerName}</h5>
                                    <span className="badge bg-warning text-dark text-uppercase">
                                        {order.status}
                                    </span>
                                </div>

                                <ul className="mb-3">
                                    {order.items.map((item, idx) => (
                                        <li key={`${order.id}-${item.id}-${idx}`}>
                                            {item.title} — {Number(item.price || 0).toFixed(2)} €
                                        </li>
                                    ))}
                                </ul>
                                    <p className="fw-bold">
                                    Total: {Number(order.total || 0).toFixed(2)} €
                                </p>
                            </div>

                            <div className="d-flex gap-2">
                                <button
                                    type="button"
                                    className="btn btn-warning btn-sm"
                                    disabled={order.status === "em confecção"}
                                    onClick={() => handleStatusChange(order.id, "em confecção")}
                                >
                                    Em confecção
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-success btn-sm"
                                    disabled={order.status === "entregue"}
                                    onClick={() => handleStatusChange(order.id, "entregue")}
                                >
                                    Entregue
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
</div>


    );
}