import Form from "./Form";
import PuzzleSetup from "../PuzzleSetup";
import PuzzleGrid from "../PuzzleGrid";
import { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function Page() {
    const estadoPadrao = [1, 2, 3, 4, 5, 6, 7, 8, 0];

    const [confirmed, setConfirmed] = useState(false);
    const [finalState, setFinalState] = useState(estadoPadrao);
    const [initialState, setInitialState] = useState(estadoPadrao);
    const [form, setForm] = useState({
        heuristica: false,
        busca: true,
        nivel: true,
    });
    const [tempo, setTempo] = useState(0);
    const [qtdNosVizitados, setQtdNosVizitados] = useState(0);

    const [caminho, setCaminho] = useState([]);
    const [custo, setCusto] = useState(0);

    // Estados para passo a passo
    const [stepIndex, setStepIndex] = useState(0);
    const [autoPlay, setAutoPlay] = useState(false);
    const intervalRef = useRef(null);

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
                setTempo(response.data.tempo);
                setQtdNosVizitados(response.data.qtdNosVizitados);
                setStepIndex(0);
            }
        } catch (err) {
            console.error("Erro ao enviar:", err);
        }
    }

    async function embaralhar() {
        try {
            const response = await axios.post("http://localhost:8080/puzzle/embaralhar", {
                initialState
            });
            if (response.status === 200) {
                setInitialState(response.data.initialState);
            }
        } catch (err) {
            console.error("Erro ao embaralhar:", err);
        }
    }

    function limparTudo() {
        setFinalState(estadoPadrao);
        setInitialState(estadoPadrao);
        setConfirmed(false);
        setCaminho([]);
        setCusto(0);
        setStepIndex(0);
        setAutoPlay(false);
        clearInterval(intervalRef.current);
    }

    useEffect(() => {
        if (autoPlay) {
            intervalRef.current = setInterval(() => {
                setStepIndex(prev => {
                    if (prev < caminho.length - 1) return prev + 1;
                    clearInterval(intervalRef.current);
                    setAutoPlay(false);
                    return prev;
                });
            }, 1000);
        }
        return () => clearInterval(intervalRef.current);
    }, [autoPlay, caminho]);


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


                    {/* Grid passo a passo */}
                    {caminho.length > 0 && confirmed && (
                        <div className="flex flex-col items-center bg-white p-4 rounded-2xl shadow-md">
                            <h2 className="text-lg font-bold mb-2">Resolução passo a passo</h2>
                            <h2 className="mb-2">Tempo: {tempo} ms</h2>
                            <h2 className="mb-2">Quantidade de nós vizitados: {qtdNosVizitados}</h2>
                            <PuzzleGrid
                                initialNumbers={caminho[stepIndex]}
                                locked
                            />
                            <span className="mt-2 text-sm text-gray-600">
                                Passo {stepIndex} de {caminho.length - 1}
                            </span>

                            {/* Botões de controle */}
                            <div className="flex flex-col gap-4 mt-4 items-center">
                                {/* Linha superior: Passo anterior / Próximo passo */}
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => {
                                            setAutoPlay(false);
                                            setStepIndex(prev => Math.max(prev - 1, 0))}}
                                        disabled={stepIndex === 0}
                                        className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:bg-gray-400"
                                    >
                                        Passo anterior
                                    </button>

                                    <button
                                        onClick={() => {
                                            setAutoPlay(false);
                                            setStepIndex(prev => Math.min(prev + 1, caminho.length - 1));
                                        }}
                                        disabled={stepIndex >= caminho.length - 1}
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                                    >
                                        Próximo passo
                                    </button>
                                </div>

                                {/* Linha inferior: Continuar / Reiniciar */}
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setAutoPlay(true)}
                                        disabled={autoPlay || stepIndex >= caminho.length - 1}
                                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400"
                                    >
                                        Continuar
                                    </button>

                                    <button
                                        onClick={() => {
                                            setStepIndex(0);
                                            setAutoPlay(false);
                                            clearInterval(intervalRef.current);
                                        }}
                                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                                    >
                                        Reiniciar
                                    </button>
                                </div>
                            </div>

                        </div>
                    )}

                </div>

                {/* Resultado da busca */}
                {caminho.length > 0 && (
                    <div className="bg-white p-4 rounded-2xl shadow-md flex flex-col items-center">
                        <h2 className="text-2xl font-bold mb-4 text-gray-800">
                            Todos os passos (custo: {custo})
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
