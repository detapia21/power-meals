'use client'
import { useState } from "react";

// Forma de cada semana del menú (viene de getMenu en src/lib/content.ts)
type Weeks = {
  title: string;
  dates: string;
  dishes: { day: string; name: string; description: string }[];
}[];

// Selector de semanas y tarjetas de platillos (necesita 'use client' por los botones)
export default function MenuWeeks({ weeks }: { weeks: Weeks }) {
  // Estado para controlar qué semana se está visualizando
  const [activeIndex, setActiveIndex] = useState(0);

  const activeWeek = weeks[activeIndex];

  return (
    <>
      {/* Selector de Semanas */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {weeks.map((week, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`px-6 py-3 rounded-full text-sm md:text-base font-semibold transition-all duration-300 ${
              activeIndex === index
                ? 'bg-brand-green text-white shadow-lg transform scale-105'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {week.title} <span className="block text-xs font-normal opacity-80">{week.dates}</span>
          </button>
        ))}
      </div>

      {/* Tarjetas de Platillos */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {activeWeek?.dishes.map((dish, index) => (
          <div
            key={index}
            className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow flex flex-col h-full"
          >
            <div className="mb-3">
              <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                {dish.day}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2 leading-tight">
              {dish.name}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed flex-grow">
              {dish.description}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
