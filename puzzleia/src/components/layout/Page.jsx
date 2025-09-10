import Form from "./Form";
import PuzzleSetup from "../PuzzleSetup";

export default function Page(props) {
    

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            {/* Cabeçalho */}
            <header className="bg-gradient-to-r from-blue-700 to-black text-white text-center py-6 shadow-lg">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                    8 Puzzle Fipp
                </h1>
            </header>

            {/* Conteúdo da Página */}
            <main className="flex-grow container mx-auto p-6 flex flex-row items-start gap-8">
                <Form />
                <PuzzleSetup />
            </main>


            {/* Rodapé opcional */}
            <footer className="bg-gray-800 text-white text-center py-4 mt-auto">
                © 2025 PuzzleIA
            </footer>
        </div>
    );
}
