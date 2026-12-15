// Datos de respaldo: se muestran si la hoja de Google no está publicada
// o no se puede leer. Así el sitio nunca se queda vacío.

export const FALLBACK_MENU = [
  {
    title: "Semana 1",
    dates: "02 - 06 Oct",
    dishes: [
      { day: "Lunes", name: "Pollo al Pesto", description: "Pechuga de pollo con pasta integral y salsa pesto artesanal." },
      { day: "Martes", name: "Bowl Mexicano", description: "Quinoa, frijoles negros, maíz, aguacate y fajitas de res." },
      { day: "Miércoles", name: "Salmón al Horno", description: "Filete de salmón con costra de hierbas y espárragos." },
      { day: "Jueves", name: "Tacos de Lechuga", description: "Hojas de lechuga rellenas de pavo molido sazonado y vegetales." },
      { day: "Viernes", name: "Ensalada Griega", description: "Mezcla de verdes, queso feta, aceitunas y pollo a la plancha." },
    ]
  },
  {
    title: "Semana 2",
    dates: "09 - 13 Oct",
    dishes: [
      { day: "Lunes", name: "Lasaña de Calabacín", description: "Láminas de calabacín con salsa boloñesa de pavo y queso ligero." },
      { day: "Martes", name: "Cerdo Agridulce", description: "Lomito de cerdo con piña, pimientos y arroz jazmín." },
      { day: "Miércoles", name: "Bowl de Garbanzos", description: "Garbanzos rostizados, hummus, pepino y aderezo de tahini." },
      { day: "Jueves", name: "Pescado a la Veracruzana", description: "Filete de pescado blanco con salsa de tomate, alcaparras y olivas." },
      { day: "Viernes", name: "Hamburguesa Fit", description: "Medallón de res magra en pan integral con camote al horno." },
    ]
  },
  {
    title: "Semana 3",
    dates: "16 - 20 Oct",
    dishes: [
      { day: "Lunes", name: "Stir Fry de Pollo", description: "Pollo salteado con brócoli, zanahoria y salsa de soja baja en sodio." },
      { day: "Martes", name: "Pasta Primavera", description: "Pasta de lentejas con vegetales de temporada salteados." },
      { day: "Miércoles", name: "Albóndigas de Pavo", description: "Albóndigas caseras en salsa de tomate sobre puré de coliflor." },
      { day: "Jueves", name: "Bowl de Atún", description: "Atún fresco sellado con edamames, alga nori y arroz integral." },
      { day: "Viernes", name: "Quiche de Espinacas", description: "Porción de quiche artesanal con ensalada verde de acompañamiento." },
    ]
  }
];

export const FALLBACK_PRECIOS: { plan: string; price: number | null; priceText: string; description: string }[] = [
  { plan: "Plan semanal (5 comidas)", price: 850, priceText: "$850", description: "5 comidas completas y balanceadas" },
  { plan: "Plan personalizado (5 comidas)", price: null, priceText: "A Cotizar", description: "Envíanos tu plan por WhatsApp" },
  { plan: "Platillo Individual", price: 175, priceText: "$175", description: "Comidas individuales del plan semanal" },
];

export const FALLBACK_OPCIONES = [
  {
    category: "Proteínas",
    portion: "100g. de proteína cocida.",
    options: [
      "Tilapia, atún, medallón, salmón o camarón.",
      "Pechuga de pollo y pierna de pollo.",
    ]
  },
  {
    category: "Carbohidratos",
    portion: "100g. de carbohidratos.",
    options: ["Tostadas, arroz, papa, camote, garbanzo, pasta, quinoa, etc."]
  },
  {
    category: "Vegetales",
    portion: "1 taza de vegetales cocidos.",
    options: ["Vegetales de temporada."]
  },
];

export const FALLBACK_CONFIG: Record<string, string> = {
  mes_menu: "Octubre",
  nota_menu: "* El menú está sujeto a cambios según disponibilidad de ingredientes y temporada. Todos los platillos son preparados con ingredientes frescos y de alta calidad para garantizar sabor y nutrición en cada bocado.",
  cierre_pedidos: "viernes a las 12:00pm",
};
