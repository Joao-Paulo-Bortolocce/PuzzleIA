export default function Form({ confirmed, enviarDados, form, setForm, limpaTudo }) {
  const handleChange = (id, valor) => {
    let finalValor = valor;
    if (valor === "true") finalValor = true;
    if (valor === "false") finalValor = false;

    setForm((prev) => ({ ...prev, [id]: finalValor }));
  };

  const handleEmbaralhar = () => {
    console.log("Embaralhando peças...");
    // pode embaralhar aqui
  };

  const handleSolucao = () => {
    enviarDados();
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-md text-center">
      <h2 className="text-2xl font-bold mb-6">Configurações do Puzzle</h2>

      <div className="flex flex-col gap-4">
        {/* Escolher heurística */}
        <div>
          <label className="block font-medium mb-2 text-left">
            Função de Avaliação
          </label>
          <select
            className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            value={form.heuristica}
            onChange={(e) => handleChange("heuristica", e.target.value)}
          >
            <option value="false">Quantidade de peças fora do lugar</option>
            <option value="true">Distância Manhattan</option>
          </select>
        </div>

        {/* Escolher tipo de busca */}
        <div>
          <label className="block font-medium mb-2 text-left">
            Tipo de Busca
          </label>
          <select
            className="w-full border border-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
            value={form.busca}
            onChange={(e) => handleChange("busca", e.target.value)}
          >
            <option value="true">A*</option>
            <option value="false">Best First</option>
          </select>
        </div>

        {/* Escolher nível de busca */}
        <div>
          <label className="block font-medium mb-2 text-left">
            Nível de Busca
          </label>
          <div className="flex justify-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value={true}
                checked={form.nivel === true}
                onChange={(e) => handleChange("nivel", e.target.value)}
                className="w-4 h-4"
              />
              <span>1º nível</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="false"
                checked={form.nivel === false}
                onChange={(e) => handleChange("nivel", e.target.value)}
                className="w-4 h-4"
              />
              <span>2º nível</span>
            </label>
          </div>
        </div>

        {/* Botões de ação */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          {confirmed && (
            <>
              <button
                onClick={handleEmbaralhar}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-4 rounded-xl shadow-md transition"
              >
                Embaralhar
              </button>
              <button
                onClick={handleSolucao}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-xl shadow-md transition"
              >
                Solução
              </button>
            </>
          )}
          <button
            onClick={limpaTudo}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-xl shadow-md transition"
          >
            Limpar
          </button>
        </div>
      </div>
    </div>
  );
}
