const AnalysisHeader = ({ loading, onAnalyze }) => {
  return (
    <div className="mb-8 flex items-center justify-between rounded-3xl border border-[#EBE4D8] bg-white p-8 shadow-sm">

      <div>
        <h1 className="text-3xl font-serif text-gray-900">
          AI Interior Analysis
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Analyze this room using Gemini AI.
        </p>
      </div>

      <button
        onClick={onAnalyze}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-xl bg-[#556B42] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#4A5D34] disabled:opacity-60"
      >
        ✨ {loading ? "Analyzing..." : "Analyze Room"}
      </button>

    </div>
  );
};

export default AnalysisHeader;