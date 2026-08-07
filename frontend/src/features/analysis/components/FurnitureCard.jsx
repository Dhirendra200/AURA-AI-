const FurnitureCard = ({
  furniture = [],
}) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

      <h2 className="mb-6 text-2xl font-semibold text-white">
        Furniture Detected
      </h2>

      <ul className="space-y-3">

        {furniture.map((item) => (
          <li
            key={item}
            className="rounded-xl bg-white/5 p-4 text-gray-300"
          >
            {item}
          </li>
        ))}

      </ul>

    </div>
  );
};

export default FurnitureCard;