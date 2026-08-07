const StrengthsCard = ({
  strengths = [],
}) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

      <h2 className="mb-6 text-2xl font-semibold text-white">
        Strengths
      </h2>

      <ul className="space-y-3">

        {strengths.map((item) => (
          <li
            key={item}
            className="rounded-xl bg-green-500/10 p-4 text-green-300"
          >
            {item}
          </li>
        ))}

      </ul>

    </div>
  );
};

export default StrengthsCard;