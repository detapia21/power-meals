import { whatsappLink } from "@/lib/site";
import { getOpciones, getPrecios } from "@/lib/content";

// Las opciones y precios se editan en la hoja de Google (pestañas "Opciones" y "Precios")
export default async function Plans() {
    const categories = await getOpciones();
    const prices = await getPrecios();

    return( <section id="plans" className="bg-white py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl text-center md:text-4xl font-bold text-gray-900 mb-6">
          Plan Semanal
        </h2>
        <p className="text-lg text-center text-gray-600 max-w-3xl mx-auto mb-12">
            Incluye 5 comidas por semana completas y balanceadas.
        </p>

        {/* Opciones por categoría */}
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {categories.map((category, index) => (
            <div key={index} className="bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
              <h3 className="text-xl text-center font-semibold text-gray-900 mb-3">{category.category}</h3>
              <p className="text-gray-600 text-center mb-4">
                <b>{category.portion}</b>
              </p>
              <ul className="space-y-1 text-gray-700">
                {category.options.map((option, i) => (
                  <li key={i}>{option}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Precios (solo aparecen si hay precios en la hoja) */}
        {prices.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {prices.map((price, index) => (
              <div key={index} className="bg-brand-light/40 rounded-2xl p-6 text-center">
                <h3 className="font-semibold text-lg text-gray-900">{price.plan}</h3>
                <p className="text-3xl font-bold text-brand-dark my-2">
                  ${price.price.toLocaleString("es-MX")}
                </p>
                <p className="text-gray-600 text-sm">{price.description}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-brand-green hover:bg-brand-dark text-white font-semibold px-8 py-4 rounded-2xl shadow-lg transition-all duration-300"
          >
            Ordena por WhatsApp
          </a>
        </div>
      </div>
    </section>
    );
}
