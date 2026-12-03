import React from "react";
import { useNavigate } from "react-router-dom";
import { Lock, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FeatureGate({ message }) {
  const navigate = useNavigate();
  return (
    <div className="ll-card flex flex-col items-center gap-4 py-20 text-center" data-testid="feature-gate">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-violet-600/15 text-violet-300"><Lock className="h-6 w-6" /></span>
      <h2 className="font-head text-xl font-bold">Fonctionnalité premium</h2>
      <p className="max-w-md text-sm text-gray-400">{message || "Cette fonctionnalité nécessite une formule supérieure."}</p>
      <Button className="bg-violet-600 hover:bg-violet-500" onClick={() => navigate("/pricing")} data-testid="feature-gate-upgrade">
        Mettre à niveau <ArrowUpRight className="ml-1.5 h-4 w-4" />
      </Button>
    </div>
  );
}
