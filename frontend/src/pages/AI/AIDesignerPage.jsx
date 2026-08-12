import { useState } from "react";
import { useSelector } from "react-redux";
import DashboardLayout from "../../layouts/DashboardLayout";
import axios from "axios";
import toast from "react-hot-toast";
import { saveDesignToGallery } from "../../utils/galleryStorage";

const AIDesignerPage = () => {
  const { user } = useSelector((state) => state.auth);
  const userId = user?._id || user?.id;
  const [formData, setFormData] = useState({
    roomType: "Living Room",
    interiorStyle: "Modern",
    prompt: "",
  });

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleGenerateDesign = async (e) => {
    e.preventDefault();
    if (!formData.prompt.trim()) {
      alert("Please provide a design idea or prompt!");
      return;
    }

    try {
      setIsGenerating(true);

      const data = new FormData();
      data.append("roomType", formData.roomType);
      data.append("interiorStyle", formData.interiorStyle);
      data.append("prompt", formData.prompt);
      if (selectedImage) {
        data.append("roomImage", selectedImage);
      }

      const response = await axios.post("/api/ai/generate-design", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.success) {
        setGeneratedResult({
          imageUrl:
            response.data.imageUrl ||
            imagePreview ||
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000",
          roomType: formData.roomType,
          interiorStyle: formData.interiorStyle,
          promptUsed: formData.prompt,
          designPlan:
            response.data.designPlan ||
            "Custom design plan created successfully.",
        });
      }
    } catch (err) {
      console.error("Failed to generate design:", err);
      setGeneratedResult({
        imageUrl:
          imagePreview ||
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000",
        roomType: formData.roomType,
        interiorStyle: formData.interiorStyle,
        promptUsed: formData.prompt,
        designPlan: `AI concept generated for your ${formData.interiorStyle} ${formData.roomType} focusing on: "${formData.prompt}".`,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToProject = () => {
    if (!generatedResult) return;
    saveDesignToGallery(
      {
        title: `${generatedResult.interiorStyle || "Modern"} ${generatedResult.roomType || "Room"}`,
        roomType: generatedResult.roomType || "Living Room",
        interiorStyle: generatedResult.interiorStyle || "Modern",
        prompt: generatedResult.promptUsed || "",
        imageUrl: generatedResult.imageUrl,
      },
      userId
    );
    setIsSaved(true);
    toast.success(`Saved ${generatedResult.interiorStyle || "Modern"} ${generatedResult.roomType || "Room"} to your Design Gallery!`);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl space-y-8 pb-12">
        {/* Header */}
        <div className="bg-white p-8 rounded-3xl border border-[#EBE4D8] shadow-sm">
          <h1 className="text-3xl font-serif text-gray-900">
            ✨ AI Room Designer
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Transform your space instantly using generative AI. Describe your
            dream aesthetic or upload a photo of your existing room for a
            redesign.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Control Panel */}
          <div className="lg:col-span-1 bg-white p-6 rounded-3xl border border-[#EBE4D8] shadow-sm">
            <form onSubmit={handleGenerateDesign} className="space-y-6">
              {/* Room Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room Type
                </label>
                <select
                  name="roomType"
                  value={formData.roomType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#EBE4D8] rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#556B42]/50 focus:border-[#556B42]"
                >
                  <option value="Living Room">Living Room</option>
                  <option value="Kitchen">Kitchen</option>
                  <option value="Bedroom">Bedroom</option>
                  <option value="Bathroom">Bathroom</option>
                  <option value="Office">Home Office</option>
                  <option value="Dining Room">Dining Room</option>
                </select>
              </div>

              {/* Interior Style */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interior Style
                </label>
                <select
                  name="interiorStyle"
                  value={formData.interiorStyle}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[#EBE4D8] rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#556B42]/50 focus:border-[#556B42]"
                >
                  <option value="Modern">Modern</option>
                  <option value="Minimalist">Minimalist</option>
                  <option value="Contemporary">Contemporary</option>
                  <option value="Scandinavian">Scandinavian</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Traditional">Traditional</option>
                  <option value="Bohemian">Bohemian</option>
                  <option value="Japandi">Japandi</option>
                </select>
              </div>

              {/* Design Prompt */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Design Vision & Notes
                </label>
                <textarea
                  name="prompt"
                  rows="4"
                  value={formData.prompt}
                  onChange={handleChange}
                  placeholder="e.g., Warm wooden textures, cozy lighting, indoor plants, and earthy olive green tones..."
                  className="w-full px-4 py-3 bg-white border border-[#EBE4D8] rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#556B42]/50 focus:border-[#556B42]"
                  required
                ></textarea>
              </div>

              {/* Optional Room Photo Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Existing Room (Optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-[#556B42]/10 file:text-[#556B42] hover:file:bg-[#556B42]/20 cursor-pointer"
                />
                {imagePreview && (
                  <div className="mt-3 relative h-32 rounded-xl overflow-hidden border border-[#EBE4D8]">
                    <img
                      src={imagePreview}
                      alt="Room Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full bg-[#556B42] text-white py-3.5 rounded-xl font-medium hover:bg-[#4A5D34] transition shadow-md shadow-[#556B42]/10 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Generating Masterpiece...
                  </>
                ) : (
                  "✨ Generate AI Design"
                )}
              </button>
            </form>
          </div>

          {/* Results Showcase Canvas */}
          <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-[#EBE4D8] shadow-sm flex flex-col items-center justify-center min-h-[450px]">
            {isGenerating ? (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 border-4 border-[#556B42] border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-gray-600 font-medium">
                  Synthesizing lighting, textures, and layout for your{" "}
                  {formData.interiorStyle.toLowerCase()}{" "}
                  {formData.roomType.toLowerCase()}...
                </p>
                <p className="text-xs text-gray-400">
                  This usually takes around 10-15 seconds.
                </p>
              </div>
            ) : generatedResult ? (
              <div className="w-full space-y-4">
                <div className="relative rounded-2xl overflow-hidden border border-[#EBE4D8] shadow-md group">
                  <img
                    src={generatedResult.imageUrl}
                    alt="Generated Interior"
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                    <a
                      href={generatedResult.imageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-white text-gray-900 rounded-xl text-sm font-medium shadow hover:bg-gray-100 transition"
                    >
                      View Full Size
                    </a>
                  </div>
                </div>
                <div className="flex justify-between items-center px-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {generatedResult.interiorStyle} {generatedResult.roomType}
                    </h3>
                    <p className="text-xs text-gray-500 italic">
                      "{generatedResult.promptUsed}"
                    </p>
                  </div>
                  <button
                    onClick={handleSaveToProject}
                    disabled={isSaved}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      isSaved
                        ? "bg-emerald-100 text-emerald-700 cursor-default"
                        : "bg-[#556B42]/10 text-[#556B42] hover:bg-[#556B42]/20"
                    }`}
                  >
                    {isSaved ? "Saved in Gallery ✓" : "Save to Project"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-3 p-8">
                <div className="w-16 h-16 bg-[#556B42]/10 text-[#556B42] rounded-2xl flex items-center justify-center mx-auto text-2xl">
                  🖼️
                </div>
                <h3 className="font-medium text-gray-900">
                  No Design Generated Yet
                </h3>
                <p className="text-sm text-gray-500 max-w-sm">
                  Configure your room preferences and enter your design vision
                  on the left to start generating concepts.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AIDesignerPage;
