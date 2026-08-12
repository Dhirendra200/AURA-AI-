const AISummaryCard = ({ summary }) => {
  return (
    <div className="rounded-3xl border border-[#EBE4D8] bg-white p-8 shadow-sm">
      {/* AI Executive Summary */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#556B42] to-[#7A9E57] text-white text-lg">
          ✨
        </div>
        <h2 className="text-2xl font-semibold text-gray-900">
          AI Summary
        </h2>
      </div>

      <div className="mb-6 h-px bg-[#EBE4D8]" />

      <p className="text-base leading-8 text-gray-700">
        {summary}
      </p>
    </div>
  );
};

export default AISummaryCard;