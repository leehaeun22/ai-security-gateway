export function getRiskBadgeStyle(riskLevel) {
  const styles = {
    NONE: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    LOW: "bg-blue-50 text-blue-700 ring-blue-200",
    MEDIUM: "bg-yellow-50 text-yellow-700 ring-yellow-200",
    HIGH: "bg-orange-50 text-orange-700 ring-orange-200",
    CRITICAL: "bg-red-50 text-red-700 ring-red-200",
  };

  return styles[riskLevel] || "bg-slate-100 text-slate-700 ring-slate-200";
}

export function getPiiTypeBadgeStyle(type) {
  const styles = {
    NAME: "bg-blue-50 text-blue-700 ring-blue-200",
    PHONE: "bg-purple-50 text-purple-700 ring-purple-200",
    EMAIL: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    ADDRESS: "bg-amber-50 text-amber-700 ring-amber-200",
    RRN: "bg-red-50 text-red-700 ring-red-200",
    CARD: "bg-rose-50 text-rose-700 ring-rose-200",
    SECRET: "bg-red-50 text-red-700 ring-red-200",
  };

  return styles[type] || "bg-slate-100 text-slate-700 ring-slate-200";
}
