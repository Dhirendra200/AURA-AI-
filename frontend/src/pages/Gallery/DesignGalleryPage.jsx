import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sparkles,
  Search,
  Download,
  Copy,
  Trash2,
  Maximize2,
  X,
  Filter,
  Check,
  FolderPlus,
} from "lucide-react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getSavedGalleryDesigns,
  deleteDesignFromGallery,
} from "../../utils/galleryStorage";

const ROOM_CATEGORIES = [
  "All",
  "Living Room",
  "Kitchen",
  "Bedroom",
  "Bathroom",
  "Office",
  "Dining Room",
];

const DesignGalleryPage = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const userId = user?._id || user?.id;

  const [designs, setDesigns] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeLightbox, setActiveLightbox] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const loaded = getSavedGalleryDesigns(userId);
    setDesigns(loaded);
  }, [userId]);

  const handleDelete = (id, title) => {
    const updated = deleteDesignFromGallery(id, userId);
    setDesigns(updated);
    if (activeLightbox?.id === id) {
      setActiveLightbox(null);
    }
    toast.success(`Removed "${title}" from your gallery.`);
  };

  const handleCopyPrompt = (id, prompt) => {
    navigator.clipboard.writeText(prompt);
    setCopiedId(id);
    toast.success("Prompt copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (imageUrl, title) => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `${title.toLowerCase().replace(/\s+/g, "-")}-design.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Downloading design image...");
  };

  // Filtering Logic
  const filteredDesigns = designs.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" ||
      item.roomType?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      !searchQuery.trim() ||
      item.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.prompt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.interiorStyle?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-8 pb-16">
        {/* Header Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl border border-[#EBE4D8] shadow-sm">
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[#556B42]/10 p-3 text-[#556B42]">
                <Sparkles size={24} />
              </div>
              <h1 className="text-3xl font-serif text-gray-900">Design Gallery</h1>
            </div>
            <p className="mt-2 text-sm text-gray-500 max-w-2xl">
              Your curated collection of AI-generated interior concepts, Vastu-aligned layouts, and spatial renders.
            </p>
          </div>

          <button
            onClick={() => navigate("/ai")}
            className="flex items-center gap-2 rounded-xl bg-[#556B42] px-6 py-3.5 text-sm font-medium text-white shadow-md shadow-[#556B42]/10 transition hover:bg-[#4A5D34] shrink-0"
          >
            <Sparkles size={18} />
            Generate New Design
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {ROOM_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? "bg-[#556B42] text-white shadow-sm"
                    : "bg-white border border-[#EBE4D8] text-gray-600 hover:bg-gray-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by style, prompt..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#EBE4D8] rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#556B42]"
            />
          </div>
        </div>

        {/* Gallery Grid */}
        {filteredDesigns.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#EBE4D8] bg-white p-16 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#556B42]/10 text-[#556B42]">
              <FolderPlus size={32} />
            </div>
            <h2 className="text-xl font-serif text-gray-900">No Saved Designs Found</h2>
            <p className="mt-1 text-sm text-gray-500 max-w-md mx-auto">
              {searchQuery || selectedCategory !== "All"
                ? "No saved renders match your search filters. Try resetting filters."
                : "Generate AI interior designs and save them here for your workspace projects."}
            </p>
            <button
              onClick={() => navigate("/ai")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#556B42] px-6 py-3 text-sm font-medium text-white hover:bg-[#4A5D34] transition"
            >
              <Sparkles size={18} />
              Generate Design Now
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDesigns.map((item) => (
              <div
                key={item.id}
                className="group rounded-3xl border border-[#EBE4D8] bg-white overflow-hidden shadow-sm hover:shadow-md transition duration-300 flex flex-col"
              >
                {/* Image Container with Hover Actions Overlay */}
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-3">
                    <button
                      onClick={() => setActiveLightbox(item)}
                      className="p-3 bg-white/90 text-gray-900 rounded-full hover:bg-white transition shadow"
                      title="View Full Size"
                    >
                      <Maximize2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDownload(item.imageUrl, item.title)}
                      className="p-3 bg-white/90 text-gray-900 rounded-full hover:bg-white transition shadow"
                      title="Download Render"
                    >
                      <Download size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id, item.title)}
                      className="p-3 bg-rose-500/90 text-white rounded-full hover:bg-rose-600 transition shadow"
                      title="Delete from Gallery"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold rounded-full tracking-wider uppercase">
                      {item.interiorStyle}
                    </span>
                    <span className="px-3 py-1 bg-[#556B42] text-white text-[11px] font-semibold rounded-full tracking-wider uppercase">
                      {item.roomType}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg font-serif font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-gray-600 bg-[#FDFBF7] p-3 rounded-xl border border-[#EBE4D8] line-clamp-2 italic">
                      "{item.prompt}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#EBE4D8] text-xs text-gray-500">
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>

                    <button
                      onClick={() => handleCopyPrompt(item.id, item.prompt)}
                      className="flex items-center gap-1.5 text-[#556B42] font-semibold hover:underline"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check size={14} /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={14} /> Copy Prompt
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lightbox Zoom Modal */}
        {activeLightbox && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl space-y-4">
              <button
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black transition"
              >
                <X size={20} />
              </button>

              <div className="relative h-[500px] bg-black flex items-center justify-center">
                <img
                  src={activeLightbox.imageUrl}
                  alt={activeLightbox.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="p-6 flex items-center justify-between bg-white border-t border-gray-100">
                <div>
                  <h3 className="text-xl font-serif text-gray-900">
                    {activeLightbox.title}
                  </h3>
                  <p className="text-xs text-gray-500 italic mt-1 max-w-xl">
                    "{activeLightbox.prompt}"
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() =>
                      handleDownload(activeLightbox.imageUrl, activeLightbox.title)
                    }
                    className="flex items-center gap-2 px-4 py-2.5 bg-[#556B42] text-white rounded-xl text-xs font-semibold hover:bg-[#4A5D34] transition"
                  >
                    <Download size={16} /> Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default DesignGalleryPage;
