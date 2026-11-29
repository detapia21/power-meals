import { getMenu, getConfig } from "@/lib/content";
import MenuWeeks from "./MenuWeeks";

// El menú se edita en la hoja de Google (pestañas "Menu" y "Config")
export default async function MenuSection() {
  const weeks = await getMenu();
  const config = await getConfig();

  return (
    <section id="menu" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Menú de {config.mes_menu}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubre los platillos equilibrados y deliciosos que hemos preparado para ti este mes.
          </p>
        </div>

        {/* Semanas y platillos */}
        <MenuWeeks weeks={weeks} />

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
