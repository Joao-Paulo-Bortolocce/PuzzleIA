import { useState } from "react";

export default function Form() {
  const [estadoFinal, setEstadoFinal] = useState("");
  const [embaralhar, setEmbaralhar] = useState(false);
  const [heuristica, setHeuristica] = useState("foraDoLugar");
  const [busca, setBusca] = useState("aStar");
  const [nivel, setNivel] = useState("1");

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      estadoFinal,
      embaralhar,
      heuristica,
      busca,
      nivel,
    };
    console.log("Configurações escolhidas:", formData);
    // Aqui você pode chamar sua função que executa a busca A* usando esses dados
  };

  return (
    <div className=" p-2 bg-white rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold text-center mb-4">Configurações do Puzzle</h2>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        
        {/* Definir estado final */}
        <div>
          <label className="block font-medium mb-1">Estado Final</label>
          <input
            type="text"
            placeholder="Digite o estado final (ex: 1,2,3,4,5,6,7,8,0)"
            className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            value={estadoFinal}
            onChange={(e) => setEstadoFinal(e.target.value)}
          />
        </div>

        {/* Embaralhar peças */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="embaralhar"
            checked={embaralhar}
            onChange={(e) => setEmbaralhar(e.target.checked)}
          />
          <label htmlFor="embaralhar" className="cursor-pointer">
            Embaralhar peças
          </label>
        </div>

        {/* Escolher heurística */}
        <div>
          <label className="block font-medium mb-1">Função de Avaliação</label>
          <select
            className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            value={heuristica}
            onChange={(e) => setHeuristica(e.target.value)}
          >
            <option value="foraDoLugar">Quantidade de peças fora do lugar</option>
            <option value="manhattan">
              Soma das distâncias Manhattan de cada peça
            </option>
          </select>
        </div>

        {/* Escolher tipo de busca */}
        <div>
          <label className="block font-medium mb-1">Tipo de Busca</label>
          <select
            className="w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          >
            <option value="aStar">A*</option>
            <option value="greedy">Busca Gulosa</option>
            <option value="uniformCost">Custo Uniforme</option>
          </select>
        </div>

        {/* Escolher nível de busca */}
        <div>
          <label className="block font-medium mb-1">Nível de Busca</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="1"
                checked={nivel === "1"}
                onChange={(e) => setNivel(e.target.value)}
              />
              1º nível
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="2"
                checked={nivel === "2"}
                onChange={(e) => setNivel(e.target.value)}
              />
              2º nível
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-xl shadow-md transition"
        >
          Executar Busca
        </button>
      </form>
    </div>
  );
}
