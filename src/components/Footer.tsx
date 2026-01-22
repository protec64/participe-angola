const Footer = () => {
  return (
    <footer className="py-6 px-4">
      <div className="flex items-center justify-center gap-2 text-sm text-white/90 mb-2">
        <a href="#" className="hover:underline">
          Política de Privacidade
        </a>
        <span className="text-white/60">|</span>
        <a href="#" className="hover:underline">
          Termos de Uso
        </a>
      </div>
      <p className="text-center text-sm text-white/70">
        © 2025 — Todos os direitos reservados.
      </p>
    </footer>
  );
};

export default Footer;
