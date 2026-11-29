import Image from "next/image";

// Fotos de la galería. Para agregar una foto: guardarla en /public y agregar una línea aquí.
const galleryData = [
  {
    image:"/platillo.jpg",
    alt:"Bistec con pasta y vegetales al vapor",
  },
  {
    image:"/platillos2.jpg",
    alt:"Meal preps de atún fresco con vegetales y arroz",
  },
  {
    image:"/platillos.jpg",
    alt:"Meal preps de pollo con arroz, brócoli y vegetales",
  },
];

export default function Gallery(){
    return(
        <>
        <section id="gallery" className="bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-3xl md:text-4xl text-center font-bold text-gray-900 mb-4">
                    Nuestros platillos
                </h2>
                <p className="text-lg text-center text-gray-600 max-w-2xl mx-auto mb-12">
                    Así se ven tus comidas al recibirlas: porciones completas, ingredientes frescos y listas para calentar.
                </p>

                {/* Fotos */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryData.map((photo, index) => (
                        <div key={index} className="relative w-full aspect-[3/4]">
                            <Image
                                src={photo.image}
                                alt={photo.alt}
                                fill
                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                className="object-cover rounded-2xl shadow-lg"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
        </>
    );
}
