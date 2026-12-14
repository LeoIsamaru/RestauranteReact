// Página para gestor do restaurante: Deve haver uma página destinada ao gestor do restauranre onde este insere na api 3 campos: entradas, prato principal, sobremesas.
// A rota para acesso deve estar protegida ao role gestor.

import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Owner() {
    const { user } = useAuth();

    if (user.role !== 'owner') {
        return <div>Acesso restrito apenas ao gestor do restaurante.</div>;
    }

    return (
        <div>
            <h1>Página do Gestor</h1>
            <p>Bem-vindo, gestor!</p>
        </div>
    );
}