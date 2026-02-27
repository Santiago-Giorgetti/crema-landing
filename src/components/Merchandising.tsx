import { productos } from "@/data/merchandising";

export function Merchandising() {
  return (
    <section id="merch" className="py-20 md:py-28 bg-crema-tealLight/50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="font-display text-4xl md:text-5xl text-crema-pinkLight mb-4 text-center">
          Merchandising
        </h2>
        <p className="text-crema-gold text-sm uppercase tracking-widest text-center mb-14">
          Catálogo
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {productos.map((producto) => (
            <article
              key={producto.id}
              className="group bg-crema-teal/80 border border-crema-gold/30 rounded-2xl overflow-hidden hover:border-crema-pink/40 transition-colors"
            >
              <div className="aspect-square bg-crema-tealDark/50 flex items-center justify-center p-6 relative">
                {producto.imagen ? (
                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-crema-cream/30">
                    <span className="font-display text-4xl">Crema</span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-crema-cream">{producto.nombre}</h3>
                {producto.descripcion && (
                  <p className="text-crema-cream/70 text-sm mt-1">{producto.descripcion}</p>
                )}
                <p className="mt-3 text-crema-gold font-medium">
                  {producto.precio ? `$${producto.precio}` : "Consultar"}
                </p>
                <p className="text-crema-cream/50 text-xs mt-2">
                  Próximamente: compra con Mercado Pago
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
