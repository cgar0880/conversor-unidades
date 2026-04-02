"use client";

import { useState } from "react";

type Categoria = "temperatura" | "peso" | "distancia";

const conversiones = {
  temperatura: {
    label: "Temperatura",
    unidades: ["Celsius", "Fahrenheit", "Kelvin"],
    convertir: (valor: number, desde: string, hasta: string): number => {
      let celsius = valor;
      if (desde === "Fahrenheit") celsius = (valor - 32) * (5 / 9);
      if (desde === "Kelvin") celsius = valor - 273.15;

      if (hasta === "Celsius") return celsius;
      if (hasta === "Fahrenheit") return celsius * (9 / 5) + 32;
      if (hasta === "Kelvin") return celsius + 273.15;
      return valor;
    },
  },
  peso: {
    label: "Peso",
    unidades: ["Kilogramos", "Libras", "Gramos"],
    convertir: (valor: number, desde: string, hasta: string): number => {
      let kg = valor;
      if (desde === "Libras") kg = valor * 0.453592;
      if (desde === "Gramos") kg = valor / 1000;

      if (hasta === "Kilogramos") return kg;
      if (hasta === "Libras") return kg / 0.453592;
      if (hasta === "Gramos") return kg * 1000;
      return valor;
    },
  },
  distancia: {
    label: "Distancia",
    unidades: ["Kilómetros", "Millas", "Metros"],
    convertir: (valor: number, desde: string, hasta: string): number => {
      let km = valor;
      if (desde === "Millas") km = valor * 1.60934;
      if (desde === "Metros") km = valor / 1000;

      if (hasta === "Kilómetros") return km;
      if (hasta === "Millas") return km / 1.60934;
      if (hasta === "Metros") return km * 1000;
      return valor;
    },
  },
};

export default function Home() {
  const [categoria, setCategoria] = useState<Categoria>("temperatura");
  const [valor, setValor] = useState<string>("");
  const [desde, setDesde] = useState<string>("Celsius");
  const [hasta, setHasta] = useState<string>("Fahrenheit");
  const [oscuro, setOscuro] = useState<boolean>(false);

  const config = conversiones[categoria];

  const handleCategoriaChange = (nueva: Categoria) => {
    setCategoria(nueva);
    setValor("");
    setDesde(conversiones[nueva].unidades[0]);
    setHasta(conversiones[nueva].unidades[1]);
  };

  const resultado =
    valor !== "" && !isNaN(Number(valor))
      ? config.convertir(Number(valor), desde, hasta)
      : null;

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 ${oscuro ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className={`rounded-2xl shadow-md p-8 w-full max-w-md ${oscuro ? "bg-gray-800" : "bg-white"}`}>
        <div className="flex items-center justify-between mb-6">
          <h1 className={`text-2xl font-bold ${oscuro ? "text-white" : "text-gray-800"}`}>
            Conversor de unidades
          </h1>
          <button
            onClick={() => setOscuro(!oscuro)}
            className={`p-2 rounded-lg text-lg transition-colors ${oscuro ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
            title={oscuro ? "Modo claro" : "Modo oscuro"}
          >
            {oscuro ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Selector de categoría */}
        <div className="flex gap-2 mb-6">
          {(Object.keys(conversiones) as Categoria[]).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoriaChange(cat)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                categoria === cat
                  ? "bg-blue-600 text-white"
                  : oscuro
                  ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {conversiones[cat].label}
            </button>
          ))}
        </div>

        {/* Selectores de unidad */}
        <div className="flex items-center gap-3 mb-4">
          <select
            value={desde}
            onChange={(e) => setDesde(e.target.value)}
            className={`flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${oscuro ? "bg-gray-700 border-gray-600 text-gray-100" : "border-gray-200 text-gray-700"}`}
          >
            {config.unidades.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>

          <span className={`text-xl ${oscuro ? "text-gray-400" : "text-gray-400"}`}>→</span>

          <select
            value={hasta}
            onChange={(e) => setHasta(e.target.value)}
            className={`flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${oscuro ? "bg-gray-700 border-gray-600 text-gray-100" : "border-gray-200 text-gray-700"}`}
          >
            {config.unidades.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>

        {/* Input de valor */}
        <input
          type="number"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="Introduce un valor..."
          className={`w-full border rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 ${oscuro ? "bg-gray-700 border-gray-600 text-gray-100 placeholder-gray-400" : "border-gray-200 text-gray-700"}`}
        />

        {/* Resultado */}
        <div className={`rounded-xl p-4 text-center min-h-[72px] flex items-center justify-center ${oscuro ? "bg-gray-700" : "bg-blue-50"}`}>
          {resultado !== null ? (
            <div>
              <p className="text-sm text-blue-400 mb-1">Resultado</p>
              <p className="text-3xl font-bold text-blue-700">
                {resultado % 1 === 0
                  ? resultado
                  : resultado.toFixed(4).replace(/\.?0+$/, "")}
                <span className="text-lg font-normal ml-2">{hasta}</span>
              </p>
            </div>
          ) : (
            <p className="text-gray-400 text-sm">
              Introduce un valor para ver el resultado
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
