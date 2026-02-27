export function Hero() {
  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-crema-teal/50 to-crema-teal" />
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <p className="text-crema-cream/90 text-sm md:text-base uppercase tracking-[0.3em] mb-4">
          Banda
        </p>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-crema-pinkLight drop-shadow-lg animate-glow-pulse" style={{ textShadow: "0 0 20px rgba(255,105,180,0.6), 0 0 40px rgba(233,30,140,0.4)" }}>
          Crema
        </h1>
        <p className="mt-6 text-crema-cream/80 text-lg md:text-xl max-w-xl mx-auto">
          Sonido fresco, directo y con identidad. Conocé la banda, las fechas y el merchandising oficial.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#about"
            className="px-6 py-3 rounded-full bg-crema-pink text-crema-white font-medium hover:bg-crema-pinkNeon transition-colors shadow-lg"
          >
            Conocenos
          </a>
          <a
            href="#fechas"
            className="px-6 py-3 rounded-full border-2 border-crema-gold text-crema-gold font-medium hover:bg-crema-gold/10 transition-colors"
          >
            Próximas fechas
          </a>
        </div>
      </div>
      {/* Detalle decorativo tipo “goteo” */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-crema-teal to-transparent" />
    </section>
  );
}
