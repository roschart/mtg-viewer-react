// import { useState } from 'react'
import './App.css'

export default function App() {
  return (
    <div className="flex flex-row h-full w-full">
      <section className="basis-1/4 p-4 bg-white shadow overflow-y-auto">
        <input
          type="text"
          placeholder="Nombre de carta"
          className="border p-2 rounded w-full mb-2"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
          Buscar
        </button>
        <ul className="mt-4 space-y-1 text-sm text-gray-700">
        </ul>
      </section>

      {/* Sección del Deck */}
      <section className="basis-1/4 p-4 bg-gray-100 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-2">Deck</h2>
        <ul className="space-y-1 text-gray-800">
        </ul>
      </section>

      {/* Sección de Detalle */}
      <section className="basis-1/2 p-4 bg-white overflow-y-auto">
        <h2 className="text-xl font-semibold mb-2">Detalle</h2>
        <div>
          {/* Aquí se renderiza el detalle */}
        </div>
      </section>
    </div>
  );
}
