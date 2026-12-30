// Página para gestor do restaurante: Deve haver uma página destinada ao gestor do restauranre onde este insere na api 3 campos: entradas, prato principal, sobremesas.
// A rota para acesso deve estar protegida ao role gestor.

import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { addFood } from "../http";

export default function Owner() {
    const { user } = useAuth();
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Apenas o dono tem acesso a esta pagina. Para outros mostra a mensagem
    if (user?.role !== "owner") {
        return <div>Acesso restrito apenas ao gestor do restaurante.</div>;
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        setError("");

        const formData = new FormData(event.target);
        const category = formData.get("foodType");
        const name = String(formData.get("name") || "").trim();
        const price = Number(formData.get("price"));
        const imageEntry = formData.get("image");
        const image =
            imageEntry instanceof File
                ? imageEntry.name
                : String(imageEntry || "").trim();

        if (!name || Number.isNaN(price) || price < 0) {
            setError(
                "Preencha um nome válido e um preço igual ou superior a 0.",
            );
            return;
        }

        const newFood = {
            id: `f-${Date.now()}`,
            title: name,
            category,
            price,
            image: {
                src: image || "no_photo_15484675.png",
                alt: name,
            },
        };

        let responseMessage;
        let submissionError;
        let failed = false;

        try {
            responseMessage = await addFood(newFood);
        } catch (err) {
            submissionError = err;
            failed = true;
        }

        if (failed) {
            setError(
                submissionError?.message || "Erro ao adicionar prato.",
            );
            return;
        }

        setMessage(responseMessage || "Prato adicionado com sucesso!");
        event.target.reset();
    }

    return (
        <div>
            <h1>Página do Gestor</h1>
            <p>Bem-vindo, gestor!</p>

            {/* Cartão do form para adicionar novos pratos */}
            <div className="owner-grid">
                <div className="card owner-card shadow-sm h-100">
                    <div className="card-body">
                        <h5 className="card-title mb-3">
                            Adicionar novo prato
                        </h5>

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label
                                    htmlFor="foodType"
                                    className="form-label"
                                >
                                    Tipo de Prato
                                </label>
                                <select
                                    name="foodType"
                                    id="foodType"
                                    className="form-select"
                                    defaultValue="entrada"
                                >
                                    <option value="entrada">Entrada</option>
                                    <option value="principal">Prato Principal</option>
                                    <option value="sobremesa">Sobremesa</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">
                                    Nome do Prato
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    className="form-control"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="price" className="form-label">
                                    Preço (€)
                                </label>
                                <input
                                    id="price"
                                    name="price"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    className="form-control"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label
                                    htmlFor="formFile"
                                    className="form-label"
                                >
                                    Imagem
                                </label>
                                <input
                                    className="form-control"
                                    type="file"
                                    id="formFile"
                                    name="image"
                                    required
                                />
                            </div>

                            {message && (
                                <p className="text-success">{message}</p>
                            )}
                            {error && <p className="text-danger">{error}</p>}

                            <button type="submit" className="btn btn-primary">
                                Adicionar
                            </button>
                        </form>
                    </div>{" "}
                </div>

                {/* Cartão de com os pedidos atuais  */}
                <div className="card owner-card shadow-sm h-100">
                    <div className="card-body">
                        <h5 className="card-title mb-3">
                            Estado dos pedidos atuais
                        </h5>
                        <p className="mb-0">
                            Espaço reservado para futuras funcionalidades do
                            gestor.
                        </p>
                    </div>
                </div>

                {/* Cartão dos últimos pedidos concluidos */}
                <div className="card owner-card shadow-sm h-100">
                    <div className="card-body">
                        <h5 className="card-title mb-3">
                            Últimos pedidos concluídos
                        </h5>
                        <p className="mb-0">
                            Espaço reservado para futuras funcionalidades do
                            gestor.
                        </p>
                    </div>
                </div>

                {/* Cartão de novas funcionalidades */}
                <div className="card owner-card shadow-sm h-100">
                    <div className="card-body">
                        <h5 className="card-title mb-3">
                            Outras funcionalidades a adicionar 2
                        </h5>
                        <p className="mb-0">
                            Espaço reservado para futuras funcionalidades do
                            gestor.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
