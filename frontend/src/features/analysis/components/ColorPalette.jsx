const ColorPalette = ({ colors = [] }) => {
  return (
    <div className="rounded-3xl border border-[#EBE4D8] bg-white p-8 shadow-sm">

      <h2 className="mb-6 text-xl font-semibold text-gray-900">
        🎨 Color Palette
      </h2>

      <div className="flex flex-wrap gap-5">
        {colors.map((color) => (
          <div key={color} className="text-center">
            <div
              className="h-14 w-14 rounded-2xl border border-[#EBE4D8] shadow-sm"
              style={{ background: color }}
            />
            <p className="mt-2 text-xs text-gray-500 max-w-[3.5rem] truncate">
              {color}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default ColorPalette;