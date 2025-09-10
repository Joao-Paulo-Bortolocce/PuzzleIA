import { useState } from "react";
import PuzzleGrid from "./PuzzleGrid";

export default function PuzzleSetup() {
  const [finalState, setFinalState] = useState([1, 2, 3, 4, 5, 6, 7, 8, 0]); // objetivo
  const [confirmed, setConfirmed] = useState(false);
   const [initialState, setInitialState] = useState(finalState); 

  const handleConfirm = () => {
    if(!confirmed){
        setInitialState(finalState)
    }
    setConfirmed(!confirmed);
    
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Grid Final */}
      <div>
        <h2 className="text-xl font-bold mb-2">Defina o estado final</h2>
        <PuzzleGrid
          initialNumbers={finalState}
          locked={confirmed} // trava depois da confirmação
          onChange={setFinalState}
        />
        {
          <button
            onClick={handleConfirm}
            className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
           {!confirmed ?  "Confirmar Estado Final" : "Alterar Estado Final"}
          </button>
        }
      </div>

      {/* Grid Inicial (só aparece depois da confirmação) */}
      {confirmed && (
        <div>
          <h2 className="text-xl font-bold mb-2">Defina o estado inicial</h2>
          <PuzzleGrid
            initialNumbers={initialState} // inicial padrão
          />
        </div>
      )}
    </div>
  );
}
