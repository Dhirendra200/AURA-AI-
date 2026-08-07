const LightingCard = ({
  lighting,
}) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

      <h2 className="mb-6 text-2xl font-semibold text-white">
        Lighting
      </h2>

      <div className="space-y-4">

        <div>

          <p className="text-gray-400">
            Natural
          </p>

          <p className="text-white">
            {lighting?.natural}
          </p>

        </div>

        <div>

          <p className="text-gray-400">
            Artificial
          </p>

          <p className="text-white">
            {lighting?.artificial}
          </p>

        </div>

      </div>

    </div>
  );
};

export default LightingCard;