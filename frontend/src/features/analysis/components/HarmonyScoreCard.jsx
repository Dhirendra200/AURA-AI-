const HarmonyScoreCard = ({
  score,
}) => {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-8">

      <h2 className="text-lg text-white/80">
        Harmony Score
      </h2>

      <p className="mt-3 text-6xl font-bold text-white">
        {score ?? 0}
      </p>

      <p className="mt-2 text-white/80">
        /100
      </p>

    </div>
  );
};

export default HarmonyScoreCard;