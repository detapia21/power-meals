// Lee el contenido del sitio (menú, precios, opciones del plan) desde la hoja de Google.
// La hoja se vuelve a leer cada 15 minutos; si falla, se usan los datos de src/data/fallback.ts

import Papa from "papaparse";
import { SHEET_URL } from "@/lib/site";
import { FALLBACK_MENU, FALLBACK_PRECIOS, FALLBACK_OPCIONES, FALLBACK_CONFIG } from "@/data/fallback";

// Número (gid) de cada pestaña de la hoja. No cambian aunque se renombren las pestañas.
const TAB_MENU = 0;
const TAB_PRECIOS = 1;
const TAB_OPCIONES = 2;
const TAB_CONFIG = 3;

// Lee una pestaña y regresa sus filas como objetos { columna: valor }.
// Regresa una lista vacía si la hoja no está configurada o no responde.
async function readTab(gid: number){
    if(!SHEET_URL) return [];

    // Saca el id de la hoja del enlace de compartir: .../spreadsheets/d/<id>/edit...
    const sheetId = SHEET_URL.split("/d/")[1]?.split("/")[0];
    if(!sheetId) return [];

    try{
        const res = await fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`, { next: { revalidate: 900 } });
        if(!res.ok) return [];

        const text = await res.text();
        const result = Papa.parse<Record<string, string>>(text, {
            header: true,
            skipEmptyLines: true,
            transformHeader: (header) => header.trim().toLowerCase(),
            transform: (value) => value.trim(),
        });
        return result.data;
    }catch{
        return [];
    }
}

// Menú: agrupa los platillos por semana, en el orden de la hoja
export async function getMenu(){
    const rows = await readTab(TAB_MENU);
    const weeks: typeof FALLBACK_MENU = [];

    for(const row of rows){
        if(!row.semana || !row.platillo) continue; // fila incompleta

        let week = weeks.find(w => w.title === row.semana);
        if(!week){
            week = { title: row.semana, dates: row.fechas || "", dishes: [] };
            weeks.push(week);
        }
        week.dishes.push({ day: row.dia || "", name: row.platillo, description: row.descripcion || "" });
    }

    return weeks.length > 0 ? weeks : FALLBACK_MENU;
}

// Precios: si el precio es un número se muestra como "$850";
// si es texto (p. ej. "A cotizar") se muestra tal cual.
export async function getPrecios(){
    const rows = await readTab(TAB_PRECIOS);
    const prices: typeof FALLBACK_PRECIOS = [];

    for(const row of rows){
        if(!row.plan || !row.precio) continue;

        const price = Number(row.precio.replace(/[$,\s]/g, "")); // acepta "$1,200"
        prices.push({
            plan: row.plan,
            price: price || null, // null cuando no es número
            priceText: price ? `$${price.toLocaleString("es-MX")}` : row.precio,
            description: row.descripcion || "",
        });
    }

    return prices.length > 0 ? prices : FALLBACK_PRECIOS;
}

// Opciones del plan: agrupa por categoría (Proteínas, Carbohidratos, Vegetales...)
export async function getOpciones(){
    const rows = await readTab(TAB_OPCIONES);
    const categories: typeof FALLBACK_OPCIONES = [];

    for(const row of rows){
        if(!row.categoria) continue;

        let category = categories.find(c => c.category === row.categoria);
        if(!category){
            category = { category: row.categoria, portion: row.porcion || "", options: [] };
            categories.push(category);
        }
        if(row.opcion) category.options.push(row.opcion);
    }

    return categories.length > 0 ? categories : FALLBACK_OPCIONES;
}

// Configuración: textos sueltos (mes del menú, nota, cierre de pedidos)
export async function getConfig(){
    const rows = await readTab(TAB_CONFIG);
    const config = { ...FALLBACK_CONFIG };

    for(const row of rows){
        if(row.clave && row.valor) config[row.clave] = row.valor;
    }

    return config;
}
