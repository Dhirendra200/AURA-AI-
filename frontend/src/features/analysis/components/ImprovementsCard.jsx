const ImprovementsCard = ({
  improvements = [],
}) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

      <h2 className="mb-6 text-2xl font-semibold text-white">
        Suggested Improvements
      </h2>

      <ul className="space-y-3">

        {improvements.map((item) => (
          <li
            key={item}
            className="rounded-xl bg-yellow-500/10 p-4 text-yellow-300"
          >
            {item}
          </li>
        ))}

      </ul>

    </div>
  );
};

export default ImprovementsCard;