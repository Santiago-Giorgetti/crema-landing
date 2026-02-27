export function AboutUs() {
  return (
    <section id="about" className="py-20 md:py-28 bg-crema-teal relative">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="font-display text-4xl md:text-5xl text-crema-pinkLight mb-4 text-center">
          Sobre nosotros
        </h2>
        <p className="text-crema-gold text-sm uppercase tracking-widest text-center mb-12">
          About us
        </p>
        <div className="space-y-6 text-crema-cream/90 text-lg leading-relaxed text-center">
          <p>
            <strong className="text-crema-cream">CREMA</strong> es una banda que fusiona sonidos frescos con una identidad propia. 
            Nacida de la escena local, llevamos nuestra música a cada show con la misma energía que ves en nuestros flyers y en nuestro merchandising.
          </p>
          <p>
            Nuestro primer disco <span className="text-crema-pinkLight font-medium">&quot;CREMA&quot;</span> ya está presentándose en vivo. 
            Te esperamos en las próximas fechas para compartir el momento.
          </p>
        </div>
      </div>
    </section>
  );
}
