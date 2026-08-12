const HarmonyScoreCard = ({ score }) => {
  const pct = Math.min(Math.max(score ?? 0, 0), 100);

  const getColor = () => {
    if (pct >= 75) return "text-[#556B42]";
    if (pct >= 50) return "text-amber-600";
    return "text-red-500";
  };

  const getBg = () => {
    if (pct >= 75) return "bg-[#556B42]/10 border-[#556B42]/30";
    if (pct >= 50) return "bg-amber-50 border-amber-200";
    return "bg-red-50 border-red-200";
  };

  return (
    <div className={`rounded-3xl border p-8 ${getBg()}`}>

      <div className="flex items-end gap-4">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">Harmony Score</p>
          <p className={`text-7xl font-bold ${getColor()}`}>
            {pct}
          </p>
          <p className="text-gray-400 text-sm mt-1">/ 100</p>
        </div>

        {/* Progress bar */}
        <div className="flex-1 mb-3">
          <div className="h-3 w-full rounded-full bg-gray-200 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${pct}%`,
                background: pct >= 75 ? "#556B42" : pct >= 50 ? "#D97706" : "#EF4444",
              }}
            />
          </div>
          <p className="mt-2 text-xs text-gray-400">
            {pct >= 75 ? "Great harmony — well balanced space!" : pct >= 50 ? "Good — some improvements possible." : "Needs attention."}
          </p>
        </div>
      </div>

    </div>
  );
};

export default HarmonyScoreCard;