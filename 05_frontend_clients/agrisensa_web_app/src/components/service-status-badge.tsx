"use client";

import React, { useEffect, useState } from "react";
import { checkServicesHealth } from "@/lib/api-client";
import { ServiceHealth } from "@/lib/types";
import { Activity, CheckCircle2, RefreshCw } from "lucide-react";

export function ServiceStatusBadge() {
  const [services, setServices] = useState<ServiceHealth[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHealth = async () => {
    setLoading(true);
    const results = await checkServicesHealth();
    setServices(results);
    setLoading(false);
  };

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, 60000);
    return () => clearInterval(interval);
  }, []);

  const allOnline = services.length > 0 && services.every((s) => s.status === "online");

  return (
    <div className="flex items-center gap-2.5 bg-[#f6f8f6] border border-[#dfe6e1] rounded-lg px-3 py-1.5">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
        </span>
        <span className="text-xs font-medium text-emerald-800 hidden sm:inline">
          {allOnline ? "Cloud Engine Online" : "Checking..."}
        </span>
      </div>

      <div className="hidden lg:flex items-center gap-2 border-l border-[#dfe6e1] pl-2.5">
        {services.map((s) => (
          <div key={s.name} className="flex items-center gap-1" title={`${s.name}: ${s.url}`}>
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            <span className="text-[11px] text-[#4b5d52] font-mono">
              {s.name.split(" ")[0]}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={fetchHealth}
        disabled={loading}
        className="text-[#5a6d62] hover:text-emerald-700 transition-colors p-0.5 rounded"
        title="Refresh Status"
      >
        <RefreshCw className={`w-3 h-3 ${loading ? "animate-spin text-emerald-600" : ""}`} />
      </button>
    </div>
  );
}
