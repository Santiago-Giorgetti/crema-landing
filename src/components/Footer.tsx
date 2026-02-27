export function Footer() {
  return (
    <footer className="bg-crema-tealDark border-t border-crema-gold/20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-display text-xl text-crema-pinkLight">Crema</span>
          <div className="flex gap-6 text-crema-cream/80 text-sm">
            <a href="#hero" className="hover:text-crema-pinkLight transition-colors">Inicio</a>
            <a href="#about" className="hover:text-crema-pinkLight transition-colors">Nosotros</a>
            <a href="#integrantes" className="hover:text-crema-pinkLight transition-colors">Integrantes</a>
            <a href="#fechas" className="hover:text-crema-pinkLight transition-colors">Fechas</a>
            <a href="#merch" className="hover:text-crema-pinkLight transition-colors">Merch</a>
          </div>
        </div>
        <p className="mt-6 text-center text-crema-cream/60 text-sm">
          © {new Date().getFullYear()} CREMA. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
