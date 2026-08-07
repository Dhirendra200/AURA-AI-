const ColorPalette = ({
  colors = [],
}) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

      <h2 className="mb-6 text-2xl font-semibold text-white">
        Color Palette
      </h2>

      <div className="flex flex-wrap gap-4">

        {colors.map((color) => (
          <div
            key={color}
            className="text-center"
          >
            <div
              className="h-16 w-16 rounded-full border border-white/20"
              style={{
                background: color,
              }}
            />

            <p className="mt-2 text-xs text-gray-400">
              {color}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
};

export default ColorPalette;