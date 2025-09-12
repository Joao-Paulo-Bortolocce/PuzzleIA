import { useState } from "react";
import PuzzleGrid from "./PuzzleGrid";

export default function PuzzleSetup({confirmed,setConfirmed,finalState,setFinalState,initialState,setInitialState}) {

  const handleConfirm = () => {
    if(!confirmed){
        setInitialState(finalState)
    }
    setConfirmed(!confirmed)
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Área principal com os dois grids lado a lado */}
      <div className="flex flex-row gap-10 justify-center items-start">
        {/* Grid Final */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold mb-2">Defina o estado final</h2>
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

        {/* Grid Inicial */}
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
