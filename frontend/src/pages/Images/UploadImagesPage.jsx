import { useParams, useNavigate } from "react-router-dom";
import { Sun, Maximize2, Layers, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import ImageUploader from "../../features/image/components/ImageUploader";
import ImageGallery from "../../features/image/components/ImageGallery";
import useImages from "../../features/image/hooks/useImages";

const UploadImagesPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { images } = useImages();

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl space-y-8 pb-12">

        {/* Header & Subtitle */}
        <div>
          <h1 className="text-3xl font-serif text-gray-900">
            Upload Room Images
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Upload clear images of your room to get the best AI analysis and Vastu recommendations.
          </p>
        </div>

        {/* Step Indicator Bar matching Figma */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EBE4D8] bg-white p-6 shadow-sm">
          
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 font-medium text-sm">
              <CheckCircle2 size={18} className="text-[#556B42]" />
            </div>
            <span className="text-sm font-medium text-gray-500">Room Details</span>
          </div>

          <div className="hidden h-px flex-1 bg-[#EBE4D8] md:block mx-4" />

          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#556B42] text-white font-medium text-sm shadow-sm">
              2
            </div>
            <span className="text-sm font-semibold text-gray-900">Upload Room</span>
          </div>

          <div className="hidden h-px flex-1 bg-[#EBE4D8] md:block mx-4" />

          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 font-medium text-sm">
              3
            </div>
            <span className="text-sm font-medium text-gray-500">AI Analysis</span>
          </div>

          <div className="hidden h-px flex-1 bg-[#EBE4D8] md:block mx-4" />

          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 font-medium text-sm">
              4
            </div>
            <span className="text-sm font-medium text-gray-500">Recommendations</span>
          </div>

        </div>

        {/* Main Content Grid (Upload/Gallery left, Tips right) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          
          {/* Left 2 Columns: Uploader & Gallery */}
          <div className="lg:col-span-2 space-y-8">
            <ImageUploader roomId={roomId} />
            <div className="space-y-4">
              <h2 className="text-xl font-serif text-gray-900">Uploaded Gallery</h2>
              <ImageGallery roomId={roomId} />
            </div>
          </div>

          {/* Right Column: Tips Card matching Figma */}
          <div className="rounded-3xl border border-[#EBE4D8] bg-white p-6 shadow-sm space-y-6 h-fit">
            <h3 className="text-lg font-serif text-gray-900">
              Tips for best results
            </h3>

            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start gap-3">
                <div className="rounded-xl bg-[#556B42]/10 p-2 text-[#556B42] shrink-0 mt-0.5">
                  <Sun size={18} />
                </div>
                <div>
                  <span className="font-medium text-gray-900 block">Take photos in natural light</span>
                  <span className="text-xs text-gray-500">Avoid harsh shadows and flash for clear details.</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="rounded-xl bg-[#556B42]/10 p-2 text-[#556B42] shrink-0 mt-0.5">
                  <Maximize2 size={18} />
                </div>
                <div>
                  <span className="font-medium text-gray-900 block">Capture all corners</span>
                  <span className="text-xs text-gray-500">Ensure room dimensions and boundaries are visible.</span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="rounded-xl bg-[#556B42]/10 p-2 text-[#556B42] shrink-0 mt-0.5">
                  <Layers size={18} />
                </div>
                <div>
                  <span className="font-medium text-gray-900 block">Avoid clutter</span>
                  <span className="text-xs text-gray-500">Clear out loose items to get accurate Vastu grid scoring.</span>
                </div>
              </li>
            </ul>

            {/* Visual Phone illustration container */}
            <div className="rounded-2xl bg-[#FDFBF7] p-4 border border-[#EBE4D8] text-center">
              <div className="text-xs font-medium text-[#556B42] uppercase tracking-wider mb-1">AI Scanner Ready</div>
              <p className="text-xs text-gray-500">Our computer vision model will evaluate layout orientation instantly.</p>
            </div>
          </div>

        </div>

        {/* Bottom Navigation Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-[#EBE4D8]">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-xl border border-[#EBE4D8] bg-white px-6 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 shadow-sm"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <button
            onClick={() => navigate(`/projects/${roomId}/analysis`)}
            className="flex items-center gap-2 rounded-xl bg-[#556B42] px-8 py-3 text-sm font-medium text-white transition hover:bg-[#4A5D34] shadow-md shadow-[#556B42]/10"
          >
            Continue
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default UploadImagesPage;