import { getCurrentWeek, getConfig } from "@/lib/content";

// El menú se edita en la hoja de Google (pestañas "Menu" y "Config").
// Solo se muestra la semana actual (ver getCurrentWeek en src/lib/content.ts).
export default async function MenuSection() {
  const week = await getCurrentWeek();
  const config = await getConfig();

  return (
    <section id="menu" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Menú de la semana
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre los platillos equilibrados y deliciosos que hemos preparado para ti esta semana.
          </p>
          {week?.dates && (
            <span className="inline-block mt-4 bg-brand-green text-white text-sm font-semibold px-5 py-2 rounded-full">
              {week.dates}
            </span>
          )}
        </div>

        {/* Tarjetas de platillos */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {week?.dishes.map((dish, index) => (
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

        {/* Nota al pie */}
        <div className="mt-12 text-center border-t border-gray-100 pt-8">
          <p className="text-sm text-gray-500 italic">
            {config.nota_menu}
          </p>
        </div>
      </div>
    </section>
  );
}
