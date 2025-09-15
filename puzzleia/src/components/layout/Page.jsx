import Form from "./Form";
import PuzzleSetup from "../PuzzleSetup";
import PuzzleGrid from "../PuzzleGrid";
import { useState } from "react";
import axios from "axios";

export default function Page() {
    const defaultState = [1, 2, 3, 4, 5, 6, 7, 8, 0];

    const [confirmed, setConfirmed] = useState(false);
    const [finalState, setFinalState] = useState(defaultState);
    const [initialState, setInitialState] = useState(defaultState);
    const [form, setForm] = useState({
        heuristica: false,
        busca: true,
        nivel: true,
    });

    const [caminho, setCaminho] = useState([]);
    const [custo, setCusto] = useState(0);

    async function enviarDados() {
        try {
            const response = await axios.post("http://localhost:8080/puzzle", {
                finalState,
                initialState,
                heuristica: form.heuristica,
                busca: form.busca,
                nivel: form.nivel,
            });

            if (response.status === 200) {
                setCaminho(response.data.caminho);
                setCusto(response.data.custo);
            }
        } catch (err) {
            console.error("Erro ao enviar:", err);
        }
    }

    async function embaralhar(){
        try{

            const response = await axios.post("http://localhost:8080/puzzle/embaralhar", {
                initialState
            });
            
            if (response.status === 200) {
                setInitialState(response.data.initialState);
            }
        }catch (err) {
            console.error("Erro ao enviar:", err);
        }
    }

    function limparTudo() {
        setFinalState(defaultState);
        setInitialState(defaultState);
        setConfirmed(false);
        setCaminho([]);
        setCusto(0);
    }

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <header className="bg-gradient-to-r from-blue-700 to-black text-white text-center py-6 shadow-lg">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                    8 Puzzle Fipp
                </h1>
            </header>

            <main className="flex-grow container mx-auto p-6 flex flex-col gap-8">
                {/* Linha com Form e Setup */}
                <div className="flex flex-row gap-8">
                    <Form
                        confirmed={confirmed}
                        enviarDados={enviarDados}
                        form={form}
                        setForm={setForm}
                        limpaTudo={limparTudo}
                        embaralhar={embaralhar}
                    />

                    <PuzzleSetup
                        setConfirmed={setConfirmed}
                        confirmed={confirmed}
                        finalState={finalState}
                        setFinalState={setFinalState}
                        initialState={initialState}
                        setInitialState={setInitialState}
                    />
                </div>

                {/* Resultado da busca */}
                {caminho.length > 0 && (
                    <div className="bg-white p-4 rounded-2xl shadow-md flex flex-col items-center">
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">
                            Passos da solução (custo: {custo})
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {caminho.map((estado, index) => (
                                <div key={index} className="flex flex-col items-center">
                                    <PuzzleGrid initialNumbers={estado} locked />
                                    <span className="mt-2 text-sm text-gray-600">
                                        Passo {index}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Botão limpar */}
                        <button
                            onClick={limparTudo}
                            className="mt-6 px-6 py-2 bg-red-600 text-white rounded-xl shadow hover:bg-red-700 transition"
                        >
                            Limpar
                        </button>
                    </div>
                )}
            </main>

            <footer className="bg-gray-800 text-white text-center py-4 mt-auto">
                © 2025 PuzzleIA
            </footer>
        </div>
    );
}
