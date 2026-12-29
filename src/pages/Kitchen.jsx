// Cozinha: Na aplicação deve haver uma rota denominada à cozinha em que aparece uma lista dos nomes da pessoa que faz o pedido e os items que lhe correspondem.
// Na cozinha deve ser possível actualizar o estado dos pedidos para: em confecção ou entregue.

import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Kitchen() {
    const { user } = useAuth();
        return (
        <div>
            <h1>Cozinha</h1>
            <p>Bem-vindo, {user?.name}!</p>
            <p>Lista de pedidos e atualização de estado a implementar.</p>
        </div>
    );
}