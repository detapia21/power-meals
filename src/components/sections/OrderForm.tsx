'use client'
import { useState } from "react";
import { whatsappLink } from "@/lib/site";

// Forma de cada precio (viene de getPrecios en src/lib/content.ts)
type Prices = {
  plan: string;
  price: number | null; // null cuando el precio es texto, p. ej. "A Cotizar"
  priceText: string;
  description: string;
}[];

// Clases que comparten todos los campos
const inputClass = "w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 bg-white";

export default function OrderForm({ prices, colonias }: { prices: Prices; colonias: string[] }){
  const [plan, setPlan] = useState(prices[0]?.plan || "");
  const [quantity, setQuantity] = useState(1);
  const [delivery, setDelivery] = useState("Recoger en punto de entrega");
  const [colonia, setColonia] = useState("");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");

  const selected = prices.find(p => p.plan === plan);
  const isHomeDelivery = delivery === "A domicilio";

  // Total estimado (sin envío). Si el plan no tiene precio numérico se muestra su texto.
  let totalText = selected?.priceText || "";
  if(selected?.price){
    totalText = `$${(selected.price * quantity).toLocaleString("es-MX")}`;
  }
  if(isHomeDelivery) totalText += " + envío (según zona)";

  // Arma el mensaje y abre WhatsApp
  function sendOrder(e: React.FormEvent){
    e.preventDefault();

    const lines = [
      "¡Hola! Quiero hacer un pedido:",
      `• Nombre: ${name}`,
      `• Plan: ${plan}`,
      `• Personas: ${quantity}`,
      `• Entrega: ${delivery}${isHomeDelivery ? ` (Col. ${colonia})` : ""}`,
    ];
    if(notes) lines.push(`• Notas / alergias: ${notes}`);
    lines.push(`• Total estimado: ${totalText}`);

    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return(
    <>
    <form onSubmit={sendOrder} className="bg-gray-50 shadow-md rounded-2xl p-6 md:p-8 space-y-6">

      {/* Nombre */}
      <div>
        <label htmlFor="order-name" className="block font-semibold text-gray-900 mb-2">Nombre y apellido</label>
        <input
          id="order-name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Plan y cantidad */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="order-plan" className="block font-semibold text-gray-900 mb-2">Plan</label>
          <select
            id="order-plan"
            required
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            className={inputClass}
          >
            {prices.map((price, index) => (
              <option key={index} value={price.plan}>
                {price.plan} — {price.priceText}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="order-quantity" className="block font-semibold text-gray-900 mb-2">Personas</label>
          <input
            id="order-quantity"
            type="number"
            min={1}
            max={50}
            required
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className={inputClass}
          />
        </div>
      </div>

      {/* Entrega */}
      <fieldset>
        <legend className="font-semibold text-gray-900 mb-2">Entrega</legend>
        <div className="grid sm:grid-cols-2 gap-3">
          {["Recoger en punto de entrega", "A domicilio"].map((option) => (
            <label key={option} className="flex items-center gap-3 border border-gray-300 rounded-xl px-4 py-3 bg-white cursor-pointer has-[:checked]:border-brand-green has-[:checked]:bg-brand-light/40">
              <input
                type="radio"
                name="delivery"
                value={option}
                checked={delivery === option}
                onChange={(e) => setDelivery(e.target.value)}
                className="accent-brand-green w-4 h-4"
              />
              {option}
            </label>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-1">Entregas los domingos y miércoles, de 4:00pm a 6:00pm.</p>
        {!isHomeDelivery && (
          <p className="text-sm text-gray-500 mt-1">Punto de entrega: 161 Culiacán, Morelos, Tecate, B.C. (casa de dos pisos amarilla con reja negra, junto a Autopartes Morfín).</p>
        )}
      </fieldset>

      {/* Colonia (solo a domicilio) */}
      {isHomeDelivery && (
        <div>
          <label htmlFor="order-colonia" className="block font-semibold text-gray-900 mb-2">Colonia</label>
          {/* Si hay colonias en la hoja se elige de la lista; si no, se escribe */}
          {colonias.length > 0 ? (
            <select
              id="order-colonia"
              required
              value={colonia}
              onChange={(e) => setColonia(e.target.value)}
              className={inputClass}
            >
              <option value="" disabled>Elige tu colonia</option>
              {colonias.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          ) : (
            <input
              id="order-colonia"
              type="text"
              required
              value={colonia}
              onChange={(e) => setColonia(e.target.value)}
              className={inputClass}
            />
          )}
          <p className="text-sm text-gray-500 mt-1">El costo de envío varía según la zona; te lo confirmamos por WhatsApp.</p>
        </div>
      )}

      {/* Notas */}
      <div>
        <label htmlFor="order-notes" className="block font-semibold text-gray-900 mb-2">
          Notas o alergias <span className="font-normal text-gray-500">(opcional)</span>
        </label>
        <textarea
          id="order-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* Total y botón */}
      <div className="border-t border-gray-200 pt-6 text-center">
        <p className="text-gray-600">Total estimado</p>
        <p className="text-3xl font-bold text-brand-dark mb-6" aria-live="polite">{totalText}</p>
        <button
          type="submit"
          className="w-full sm:w-auto bg-brand-green hover:bg-brand-dark text-white font-semibold px-8 py-4 rounded-2xl shadow-lg transition-all duration-300"
        >
          Enviar pedido por WhatsApp
        </button>
        <p className="text-sm text-gray-500 mt-3">El pago se confirma por WhatsApp (transferencia o efectivo).</p>
      </div>
    </form>
    </>
  );
}
