import { Trash2, Eye } from "lucide-react";

const ImageCard = ({
  image,
  onPreview,
  onDelete,
}) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[#EBE4D8] bg-white shadow-sm transition-all hover:shadow-md">

      <img
        src={image.url}
        alt="Room"
        className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
      />

      <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 opacity-0 transition group-hover:opacity-100">

        <button
          onClick={() => onPreview(image)}
          className="rounded-xl bg-white/20 p-2.5 text-white backdrop-blur-md transition hover:bg-white/30"
          title="Preview Image"
        >
          <Eye size={18} />
        </button>

        <button
          onClick={() => onDelete(image)}
          className="rounded-xl bg-rose-600/90 p-2.5 text-white backdrop-blur-md transition hover:bg-rose-700"
          title="Delete Image"
        >
          <Trash2 size={18} />
        </button>

      </div>

    </div>
  );
};

export default ImageCard;