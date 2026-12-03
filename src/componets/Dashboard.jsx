import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/components/Navbar";
import api from "@/lib/api";
import {
  LayoutDashboard, Store, Package, Megaphone, Wallet, MessageSquare,
  Settings, Shield, Bell, LogOut, CreditCard, Users2, Globe, Clapperboard, Stethoscope, Code2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const nav = [
  { to: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/marketplace", label: "Marketplace", icon: Store },
  { to: "/products", label: "Mes SaaS", icon: Package },
  { to: "/campaigns", label: "Mes campagnes", icon: Megaphone },
  { to: "/integration", label: "Intégration (SDK)", icon: Code2 },
  { to: "/channels", label: "Annuaire canaux", icon: Users2 },
  { to: "/domains", label: "Nom de domaine", icon: Globe },
  { to: "/studio", label: "Studio médias IA", icon: Clapperboard },
  { to: "/services", label: "Test & réparation", icon: Stethoscope },
  { to: "/subscription", label: "Abonnement", icon: Wallet },
  { to: "/messages", label: "Messagerie", icon: MessageSquare },
  { to: "/settings", label: "Paramètres", icon: Settings },
];

export default function DashboardShell({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [notifs, setNotifs] = useState({ items: [], unread: 0 });

  const loadNotifs = async () => {
    try { const { data } = await api.get("/notifications"); setNotifs(data); } catch {}
  };
  useEffect(() => { loadNotifs(); const t = setInterval(loadNotifs, 20000); return () => clearInterval(t); }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#0B0C10]">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-white/5 bg-[#0D0E14] p-4 lg:flex">
        <div className="px-2 py-3"><Logo /></div>
        <nav className="mt-4 flex-1 space-y-1">
          {nav.map((n) => {
            const active = location.pathname === n.to || (n.to !== "/dashboard" && location.pathname.startsWith(n.to));
            return (
              <Link key={n.to} to={n.to} data-testid={`sidenav-${n.to.replace(/\//g, "")}`}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${active ? "bg-violet-600/15 text-violet-300 border border-violet-500/20" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}>
                <n.icon className="h-4 w-4" /> {n.label}
              </Link>
            );
          })}
          {user?.is_admin && (
            <Link to="/admin" data-testid="sidenav-admin"
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${location.pathname.startsWith("/admin") ? "bg-blue-600/15 text-blue-300 border border-blue-500/20" : "text-gray-400 hover:bg-white/5 hover:text-white"}`}>
              <Shield className="h-4 w-4" /> Administration
            </Link>
          )}
        </nav>
        <Button variant="ghost" className="justify-start text-gray-400 hover:text-white" onClick={async () => { await logout(); navigate("/"); }}>
          <LogOut className="mr-2 h-4 w-4" /> Déconnexion
        </Button>
      </aside>

      <div className="lg:pl-64">
        <header className="glass sticky top-0 z-40 flex h-16 items-center justify-between border-b border-white/5 px-5">
          <div className="flex items-center gap-2 lg:hidden"><Logo /></div>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-3">
            <DropdownMenu onOpenChange={(o) => { if (!o && notifs.unread) api.post("/notifications/read").then(loadNotifs); }}>
              <DropdownMenuTrigger asChild>
                <button className="relative rounded-lg border border-white/10 p-2 text-gray-300 hover:text-white" data-testid="notifications-bell">
                  <Bell className="h-4 w-4" />
                  {notifs.unread > 0 && <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">{notifs.unread}</span>}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="max-h-96 w-80 overflow-auto bg-[#181A24] border-white/10 text-gray-200">
                <div className="px-3 py-2 text-xs font-semibold uppercase tracking-widest text-violet-400">Notifications</div>
                {notifs.items.length === 0 && <div className="px-3 py-6 text-center text-sm text-gray-500">Aucune notification</div>}
                {notifs.items.map((n) => (
                  <div key={n.id} className="border-t border-white/5 px-3 py-2.5 text-sm text-gray-300">{n.text}</div>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Link to="/subscription" className="hidden rounded-lg border border-white/10 p-2 text-gray-300 hover:text-white sm:block"><CreditCard className="h-4 w-4" /></Link>
            <div className="h-9 w-9 overflow-hidden rounded-full border border-white/10 bg-violet-600/20">
              {user?.picture ? <img src={user.picture} alt="" className="h-full w-full object-cover" /> :
                <span className="grid h-full w-full place-items-center font-semibold">{user?.name?.[0]?.toUpperCase()}</span>}
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-7xl p-5 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
