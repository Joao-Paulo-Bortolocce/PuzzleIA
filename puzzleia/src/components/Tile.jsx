export default function Tile({ value, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-16 h-16 flex items-center justify-center text-xl font-bold rounded-md shadow-md
        ${value === 0 ? "bg-gray-300" : "bg-blue-500 text-white hover:bg-blue-600"}`}
    >
      {value !== 0 ? value : ""}
    </button>
  );
}
