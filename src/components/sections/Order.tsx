import { getPrecios, getConfig } from "@/lib/content";
import OrderForm from "./OrderForm";

// Sección de pedido: los planes y precios salen de la hoja de Google (pestaña "Precios")
export default async function Order(){
    const prices = await getPrecios();
    const config = await getConfig();

    // Colonias para entrega a domicilio: se escriben en la hoja (pestaña "Config", clave "colonias"), separadas por coma
    const colonias = (config.colonias || "").split(",").map(c => c.trim()).filter(c => c);

    return(
        <>
        <section id="pedido" className="bg-white py-20">
            <div className="max-w-2xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl text-center font-bold text-gray-900 mb-4">
                    Haz tu pedido
                </h2>
                <p className="text-lg text-center text-gray-600 mb-10">
                    Llena el formulario y te abrimos WhatsApp con tu pedido ya escrito.
                    Cerramos pedidos el <b>{config.cierre_pedidos}</b>.
                </p>

                {/* Formulario */}
                <OrderForm prices={prices} colonias={colonias} />
            </div>
        </section>
        </>
    );
}
