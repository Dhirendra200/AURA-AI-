import { ImagePlus } from "lucide-react";

const EmptyGallery = () => {
  return (
    <div className="rounded-3xl border border-dashed border-white/10 py-20 text-center">

      <ImagePlus
        size={56}
        className="mx-auto text-gray-500"
      />

      <h2 className="mt-5 text-2xl font-semibold text-white">
        No Images Uploaded
      </h2>

      <p className="mt-2 text-gray-400">
        Upload room images to start AI analysis.
      </p>

    </div>
  );
};

export default EmptyGallery;