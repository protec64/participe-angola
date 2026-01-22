import { Link } from "react-router-dom";

interface FooterProps {
  variant?: "full" | "minimal";
}

const Footer = ({ variant = "full" }: FooterProps) => {
  if (variant === "minimal") {
    return (
      <footer className="py-6 px-4">
        <div className="flex items-center justify-center gap-4 text-sm text-white/90">
          <Link to="/privacidade" className="hover:underline">
            Privacidade
          </Link>
          <span className="text-white/60">•</span>
          <Link to="/termos" className="hover:underline">
            Termos
          </Link>
        </div>
      </footer>
    );
  }

  return (
    <footer className="py-6 px-4">
      <div className="flex items-center justify-center gap-2 text-sm text-white/90 mb-2">
        <Link to="/privacidade" className="hover:underline">
          Política de Privacidade
        </Link>
        <span className="text-white/60">|</span>
        <Link to="/termos" className="hover:underline">
          Termos de Uso
        </Link>
      </div>
      <p className="text-center text-sm text-white/70">
        © 2025 — Todos os direitos reservados.
      </p>
    </footer>
  );
};

export default Footer;
