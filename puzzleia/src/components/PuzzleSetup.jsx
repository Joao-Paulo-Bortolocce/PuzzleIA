import PuzzleGrid from "./PuzzleGrid";

export default function PuzzleSetup({
  confirmed,
  setConfirmed,
  finalState,
  setFinalState,
  initialState,
  setInitialState,
}) {
  const handleConfirm = () => {
    if (!confirmed) {
      setInitialState(finalState);
    }
    setConfirmed(!confirmed);
  };

  
  const handleInputChange = (e) => {
    const value = e.target.value;
    // divide pelos "," e transforma em números
    const numbers = value
      .split(",")
      .map((n) => parseInt(n.trim(), 10))
      .filter((n) => !isNaN(n));

    // só atualiza se o usuário digitou exatamente 9 números únicos de 0 a 8
    if (numbers.length === 9 && new Set(numbers).size === 9) {
      setFinalState(numbers);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      
      <div className="flex flex-row gap-10 justify-center items-start">
        
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-2">Defina o estado final</h2>

          
          <input
            type="text"
            placeholder="Digite: 1,2,3,4,5,6,7,8,0"
            defaultValue={finalState.join(",")}
            onChange={handleInputChange}
            disabled={confirmed}
            className="mb-4 w-64 px-3 py-2 border rounded-lg text-center focus:ring-2 focus:ring-blue-500"
          />

          <PuzzleGrid
            initialNumbers={finalState}
            locked={confirmed}
            onChange={setFinalState}
          />

          <button
            onClick={handleConfirm}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            {!confirmed ? "Confirmar Estado Final" : "Alterar Estado Final"}
          </button>
        </div>

        
        {confirmed && (
          <div className="flex flex-col items-center">
            <h2 className="text-xl font-bold mb-2">Defina o estado inicial</h2>
            <PuzzleGrid
              initialNumbers={initialState}
              onChange={setInitialState}
            />
          </div>
        )}
      </div>
    </div>
  );
}
