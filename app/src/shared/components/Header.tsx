import type { FC } from "react";
import { Link } from "react-router";
import { Button } from "../ui/Button";

export const Header: FC = () => {
  const handleLoginClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    alert("Módulo de autenticação em desenvolvimento.");
  };

  return (
    <header className="sticky top-0 z-40 bg-[#f8f9fa]/90 backdrop-blur-md border-b border-[#e2e5e9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-[#0e1013] hover:opacity-90"
          >
            <span className="w-7 h-7 rounded bg-[#0e1013] text-white flex items-center justify-center text-xs font-mono font-bold tracking-normal">
              OB
            </span>
            <span>OpenBoard</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            id="link-entrar"
            to="#login"
            onClick={handleLoginClick}
            className="text-sm font-medium text-[#5f6774] hover:text-[#0e1013] transition-colors cursor-pointer"
          >
            Entrar
          </Link>
          <Link to="/publicar">
            <Button size="sm" variant="cobalt" className="font-medium">
              Publicar<span className="hidden sm:inline"> vaga R$ 299</span>
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};
