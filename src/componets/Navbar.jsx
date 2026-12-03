import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Rocket, Menu } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Logo = ({ className = "" }) => (
  <Link to="/" className={`flex items-center gap-2 ${className}`} data-testid="navbar-logo">
    <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-blue-500">
      <Rocket className="h-4 w-4 text-white" />
    </span>
    <span className="font-head text-lg font-extrabold tracking-tight">LaunchLoop</span>
  </Link>
);

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = [
    { to: "/#how", label: "Fonctionnement" },
    { to: "/marketplace", label: "Marketplace" },
    { to: "/pricing", label: "Tarifs" },
    { to: "/#faq", label: "FAQ" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full glass border-b border-white/5">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <div className="flex items-center gap-8">
          <Logo />
          <div className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <a key={l.label} href={l.to} className="text-sm text-gray-400 transition hover:text-white">
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Button variant="ghost" className="text-gray-300 hover:text-white" onClick={() => navigate("/dashboard")} data-testid="navbar-dashboard-button">
                Dashboard
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="h-9 w-9 overflow-hidden rounded-full border border-white/10 bg-violet-600/20" data-testid="navbar-user-menu">
                    {user.picture ? <img src={user.picture} alt="" className="h-full w-full object-cover" /> :
                      <span className="grid h-full w-full place-items-center font-semibold">{user.name?.[0]?.toUpperCase()}</span>}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-[#181A24] border-white/10 text-gray-200">
                  <DropdownMenuItem onClick={() => navigate("/dashboard")}>Dashboard</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/subscription")}>Abonnement</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/settings")}>Paramètres</DropdownMenuItem>
                  {user.is_admin && <DropdownMenuItem onClick={() => navigate("/admin")}>Administration</DropdownMenuItem>}
                  <DropdownMenuItem onClick={async () => { await logout(); navigate("/"); }} data-testid="navbar-logout">Déconnexion</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Button variant="ghost" className="text-gray-300 hover:text-white" onClick={() => navigate("/login")} data-testid="navbar-login-button">
                Connexion
              </Button>
              <Button className="bg-violet-600 hover:bg-violet-500" onClick={() => navigate("/register")} data-testid="navbar-register-button">
                Commencer
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
