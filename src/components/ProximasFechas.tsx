import { fechas } from "@/data/fechas";

export function ProximasFechas() {
  return (
    <section id="fechas" className="py-20 md:py-28 bg-crema-teal">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="font-display text-4xl md:text-5xl text-crema-pinkLight mb-4 text-center">
          Próximas fechas
        </h2>
        <p className="text-crema-gold text-sm uppercase tracking-widest text-center mb-14">
          Shows
        </p>
        <div className="space-y-6">
          {fechas.map((fecha) => (
            <div
              key={fecha.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-crema-tealLight/60 border border-crema-gold/20 hover:border-crema-pink/30 transition-colors"
            >
              <div>
                <p className="text-crema-gold font-medium">{fecha.fecha} · {fecha.hora}</p>
                <h3 className="text-crema-cream text-lg font-semibold mt-1">{fecha.lugar}</h3>
                {fecha.direccion && (
                  <p className="text-crema-cream/70 text-sm mt-1">{fecha.direccion}</p>
                )}
                {fecha.extra && (
                  <p className="text-crema-pinkLight/90 text-sm mt-2">{fecha.extra}</p>
                )}
              </div>
              {fecha.link && (
                <a
                  href={fecha.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-5 py-2.5 rounded-full bg-crema-pink text-crema-white text-sm font-medium hover:bg-crema-pinkNeon transition-colors"
                >
                  Entradas
                </a>
              )}
            </div>
          ))}
        </div>
        {fechas.length === 0 && (
          <p className="text-center text-crema-cream/70 py-8">
            Próximamente anunciaremos nuevas fechas. Seguinos en redes para no perderte nada.
          </p>
        )}
      </div>
    </section>
  );
}
