import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Navbar";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0B0C10]">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-gray-500">
              La plateforme d'acquisition qui relie les créateurs de SaaS aux promoteurs,
              avec un suivi fiable des clics, conversions et commissions.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-violet-400">Produit</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/marketplace" className="hover:text-white">Marketplace</Link></li>
              <li><Link to="/pricing" className="hover:text-white">Tarifs</Link></li>
              <li><Link to="/register" className="hover:text-white">Inscription</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-violet-400">Légal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/legal/privacy" className="hover:text-white">Confidentialité</Link></li>
              <li><Link to="/legal/terms" className="hover:text-white">Conditions générales</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/5 pt-6 text-xs text-gray-600">
          © {new Date().getFullYear()} LaunchLoop. Les prix sont affichés en euros, TVA en sus le cas échéant.
        </div>
      </div>
    </footer>
  );
}
