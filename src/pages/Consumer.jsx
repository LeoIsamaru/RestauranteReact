// Consumidor: A aplicação deve carregar menu com os dados vindos da api e permitir ao user selecionar os items que quer e criar uma encomenda que a cozinha irá visualizar.
// A rota para acesso deve estar protegida ao role consumidor.

import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Consumer() {
    const { user } = useAuth();

    if (user.role !== 'consumer') {
        return <div>Acesso restrito apenas ao consumidor.</div>;
    }

    return (
        <div>
            <h1>Página do Consumidor</h1>
            <p>Bem-vindo, consumidor!</p>

{dishes.map((dish) => (
  <div className="col-12 col-md-6 col-lg-4" key={dish.id}>
    <div
      className={`dish-card selectable ${selected.includes(dish.id) ? "selected" : ""}`}
      onClick={() => toggle(dish)}
    >
      <div className="dish-img-placeholder">🍙</div>
      <div className="card-body">
        <span className="dish-category entrada">Entrada</span>
        <h3 className="dish-name">{dish.name}</h3>
      </div>
    </div>
  </div>
))}

        </div>
    );
}