import { integrantes } from "@/data/integrantes";

export function Integrantes() {
  return (
    <section id="integrantes" className="py-20 md:py-28 bg-crema-tealLight/50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="font-display text-4xl md:text-5xl text-crema-pinkLight mb-4 text-center">
          Integrantes
        </h2>
        <p className="text-crema-gold text-sm uppercase tracking-widest text-center mb-14">
          La banda
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {integrantes.map((integrante) => (
            <div
              key={integrante.id}
              className="bg-crema-teal/80 border border-crema-gold/30 rounded-2xl p-6 text-center hover:border-crema-pink/40 transition-colors"
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-crema-cream/10 border-2 border-crema-gold/40 flex items-center justify-center mb-4">
                <span className="text-3xl font-display text-crema-pinkLight">
                  {integrante.inicial}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-crema-cream">{integrante.nombre}</h3>
              <p className="text-crema-gold/90 text-sm mt-1">{integrante.rol}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
