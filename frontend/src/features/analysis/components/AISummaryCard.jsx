const AISummaryCard = ({
  summary,
}) => {
  return (
    <div className="rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-600/20 to-violet-600/20 p-8">

      <h2 className="mb-6 text-2xl font-semibold text-white">
        AI Summary
      </h2>

      <p className="text-lg leading-8 text-gray-300">
        {summary}
      </p>

    </div>
  );
};

export default AISummaryCard;