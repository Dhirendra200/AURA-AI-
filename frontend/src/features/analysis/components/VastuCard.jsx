const VastuCard = ({
  recommendations = [],
}) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-8 lg:col-span-2">

      <h2 className="mb-6 text-2xl font-semibold text-white">
        Vastu Recommendations
      </h2>

      <div className="space-y-6">

        {recommendations.map(
          (item, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white/5 p-6"
            >
              <h3 className="font-semibold text-indigo-300">
                {item.recommendation}
              </h3>

              <p className="mt-3 text-gray-300">
                <strong>
                  Traditional:
                </strong>{" "}
                {
                  item.traditionalPerspective
                }
              </p>

              <p className="mt-2 text-gray-300">
                <strong>
                  Modern:
                </strong>{" "}
                {
                  item.modernPerspective
                }
              </p>
            </div>
          ),
        )}

      </div>

    </div>
  );
};

export default VastuCard;