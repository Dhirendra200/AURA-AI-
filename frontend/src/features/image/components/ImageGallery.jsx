import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import useImages from "../hooks/useImages";

import ImageCard from "./ImageCard";
import EmptyGallery from "./EmptyGallery";
import DeleteImageDialog from "./DeleteImageDialog";

const ImageGallery = ({ roomId }) => {
  const {
    images,
    loading,
    fetchImages,
    deleteImage,
  } = useImages();

  const [selectedImage, setSelectedImage] =
    useState(null);

  useEffect(() => {
    if (roomId) {
      fetchImages(roomId);
    }
  }, [roomId, fetchImages]);

  const handleDelete = async () => {
    try {
      await deleteImage(
        roomId,
        selectedImage._id,
      );

      toast.success(
        "Image deleted successfully.",
      );

      setSelectedImage(null);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Delete failed.",
      );
    }
  };

  if (loading && !images.length) {
    return (
      <div className="py-20 text-center text-gray-500">
        Loading Images...
      </div>
    );
  }

  if (!images.length) {
    return <EmptyGallery />;
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {images.map((image) => (
          <ImageCard
            key={image._id}
            image={image}
            onPreview={() =>
              window.open(
                image.url,
                "_blank",
              )
            }
            onDelete={() =>
              setSelectedImage(image)
            }
          />
        ))}

      </div>

      <DeleteImageDialog
        open={!!selectedImage}
        loading={loading}
        onClose={() =>
          setSelectedImage(null)
        }
        onConfirm={handleDelete}
      />
    </>
  );
};

export default ImageGallery;