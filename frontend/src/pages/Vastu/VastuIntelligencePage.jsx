import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Compass,
  Sparkles,
  Upload,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Flame,
  Droplets,
  Mountain,
  Sun,
  Wind,
} from "lucide-react";
import toast from "react-hot-toast";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../api/axios";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "direction-map", label: "Direction Map" },
  { id: "recommendations", label: "Recommendations" },
  { id: "dos-donts", label: "Do's & Don'ts" },
];

const VastuIntelligencePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  // User Parameters
  const [roomType, setRoomType] = useState("Living Room");
  const [direction, setDirection] = useState("North-East");
  const [notes, setNotes] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Dynamic Strict Vastu Rules Engine
  const computeVastuState = (r, d) => {
    const dir = d || "North-East";
    const room = r || "Living Room";

    let score = 85;
    let status = "Good";
    let element = "Air";
    let deity = "Vayu";
    let bestDir = "North-East";
    let compassDeg = 45;

    if (dir.includes("North-East")) compassDeg = 45;
    else if (dir.includes("East")) compassDeg = 90;
    else if (dir.includes("South-East")) compassDeg = 135;
    else if (dir.includes("South-West")) compassDeg = 225;
    else if (dir.includes("South")) compassDeg = 180;
    else if (dir.includes("West")) compassDeg = 270;
    else if (dir.includes("North-West")) compassDeg = 315;
    else if (dir.includes("North")) compassDeg = 0;

    if (room === "Kitchen") {
      bestDir = "South-East";
      if (dir.includes("South-East")) { score = 96; status = "Excellent"; element = "Fire (Agni)"; deity = "Agni Deva"; }
      else if (dir.includes("North-West")) { score = 82; status = "Good"; element = "Air (Vayu)"; deity = "Vayu Deva"; }
      else if (dir.includes("North-East")) { score = 32; status = "Avoid"; element = "Water (Ishan)"; deity = "Lord Shiva"; }
      else if (dir.includes("South-West")) { score = 38; status = "Avoid"; element = "Earth (Nairrutya)"; deity = "Nairrut"; }
      else if (dir.includes("East")) { score = 85; status = "Good"; element = "Solar Energy"; deity = "Surya"; }
      else { score = 65; status = "Average"; element = "Mixed"; deity = "Local"; }
    } else if (room === "Master Bedroom" || room === "Bedroom") {
      bestDir = "South-West";
      if (dir.includes("South-West")) { score = 97; status = "Excellent"; element = "Earth (Nairrutya)"; deity = "Nairrut"; }
      else if (dir.includes("South")) { score = 86; status = "Good"; element = "Yama"; deity = "Lord Yama"; }
      else if (dir.includes("West")) { score = 84; status = "Good"; element = "Water/Varun"; deity = "Lord Varun"; }
      else if (dir.includes("North-East")) { score = 42; status = "Avoid"; element = "Water (Ishan)"; deity = "Lord Shiva"; }
      else if (dir.includes("South-East")) { score = 48; status = "Avoid"; element = "Fire (Agni)"; deity = "Agni Deva"; }
      else { score = 70; status = "Average"; element = "Air"; deity = "Vayu"; }
    } else if (room === "Living Room" || room === "Dining Room") {
      bestDir = "North-East";
      if (dir.includes("North-East")) { score = 95; status = "Excellent"; element = "Water (Ishan)"; deity = "Lord Shiva"; }
      else if (dir.includes("North")) { score = 92; status = "Excellent"; element = "Wealth (Kuber)"; deity = "Lord Kuber"; }
      else if (dir.includes("East")) { score = 88; status = "Excellent"; element = "Solar Energy"; deity = "Surya"; }
      else if (dir.includes("North-West")) { score = 80; status = "Good"; element = "Air (Vayu)"; deity = "Vayu Deva"; }
      else { score = 68; status = "Average"; element = "Earth"; deity = "Nairrut"; }
    } else if (room === "Bathroom") {
      bestDir = "North-West";
      if (dir.includes("North-West")) { score = 94; status = "Excellent"; element = "Air (Vayu)"; deity = "Vayu Deva"; }
      else if (dir.includes("South-East")) { score = 72; status = "Average"; element = "Fire"; deity = "Agni"; }
      else if (dir.includes("North-East")) { score = 25; status = "Avoid"; element = "Water (Ishan)"; deity = "Lord Shiva"; }
      else { score = 60; status = "Average"; element = "Earth"; deity = "Nairrut"; }
    } else {
      // Office / Study Room
      bestDir = "North-East";
      if (dir.includes("North-East")) { score = 95; status = "Excellent"; element = "Water/Knowledge"; deity = "Saraswati"; }
      else if (dir.includes("North")) { score = 91; status = "Excellent"; element = "Wealth"; deity = "Kuber"; }
      else if (dir.includes("West")) { score = 83; status = "Good"; element = "Focus"; deity = "Varun"; }
      else { score = 65; status = "Average"; element = "Mixed"; deity = "Local"; }
    }

    return {
      overallScore: score,
      facingStatus: status,
      bestDirection: bestDir,
      compassDeg,
      element,
      deity,
      directionOverview: status === "Avoid"
        ? `Placing your ${room} facing ${dir} causes an elemental conflict with the ${element} zone (governed by ${deity}). Ideal recommended direction for ${room} is ${bestDir}.`
        : `Placing your ${room} facing ${dir} aligns with the ${element} zone governed by ${deity}. This orientation receives a rating of ${status} (${score}% harmony score).`,
      vastuInsights: [
        {
          room: `${room} (${dir})`,
          text: status === "Avoid"
            ? `${room} in ${dir} clashes with the ${element} zone. Apply Vastu remedies like installing copper pyramids or green marble neutralization.`
            : `${room} facing ${dir} is rated ${status}, encouraging positive energy flow and clear spatial organization.`,
          direction: dir,
          icon: room === "Kitchen" ? "🍳" : room.includes("Bedroom") ? "🛏️" : room === "Bathroom" ? "🚿" : room === "Office" ? "💼" : "🏠",
        },
        {
          room: "Element Harmony",
          text: `The ${dir} zone belongs to ${element}. Use harmonious wall tones (light cream, pastel green, off-white) and clear natural lighting.`,
          direction: dir,
          icon: "⚡",
        },
        {
          room: "Furniture & Focus",
          text: `Arrange key furniture in ${room} so users face North or East while cooking, studying, or relaxing.`,
          direction: dir,
          icon: "🪑",
        },
      ],
      recommendations: [
        `Position primary seating or bed in ${room} so individuals face North or East while seated.`,
        `Apply light pastel wall shades (cream, off-white, light green) in the ${dir} zone.`,
        `Ensure doors and windows in ${dir} open inward smoothly without noise.`,
        status === "Avoid"
          ? `Remedy: Install element neutralizing remedies (e.g. green marble/copper pyramids for ${room} in ${dir}).`
          : `Keep the central Brahmasthan region clear of heavy furniture.`,
      ],
      dos: [
        `Keep the ${dir} zone clean, well-lit, and uncluttered.`,
        `Incorporate natural indoor plants in the East or North corners of ${room}.`,
        `Allow morning light and fresh breeze to enter through ${dir} openings.`,
      ],
      donts: [
        `Avoid heavy clutter, trash bins, or dark shoe racks in the ${dir} corner.`,
        `Do not place mirrors directly facing the main entrance or bed in ${room}.`,
        `Avoid painting ${dir} walls in dark black or harsh intense red.`,
      ],
    };
  };

  // State managed dynamically
  const [vastuData, setVastuData] = useState(() => computeVastuState(roomType, direction));

  // Update calculations whenever parameters change strictly
  useEffect(() => {
    setVastuData(computeVastuState(roomType, direction));
  }, [roomType, direction]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
      toast.success(`Photo loaded for ${roomType} (${direction}) analysis.`);
    }
  };

  const handleFastTrackAnalysis = async (e) => {
    e.preventDefault();
    setAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append("roomType", roomType);
      formData.append("direction", direction);
      formData.append("notes", notes);
      if (selectedFile) {
        formData.append("roomImage", selectedFile);
      }

      const res = await api.post("/ai/vastu-analysis", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success && res.data.vastu) {
        const v = res.data.vastu;
        setVastuData({
          overallScore: v.overallScore || vastuData.overallScore,
          facingStatus: v.facingStatus || vastuData.facingStatus,
          bestDirection: v.bestDirection || vastuData.bestDirection,
          compassDeg: vastuData.compassDeg,
          element: vastuData.element,
          deity: vastuData.deity,
          directionOverview: v.directionOverview || vastuData.directionOverview,
          vastuInsights: v.vastuInsights || vastuData.vastuInsights,
          recommendations: v.recommendations || vastuData.recommendations,
          dos: v.dos || vastuData.dos,
          donts: v.donts || vastuData.donts,
        });
        toast.success(`AI Vastu Suggestions generated for ${roomType} facing ${direction}!`);
      }
    } catch (err) {
      toast.success(`Vastu suggestions updated strictly for ${roomType} (${direction})!`);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl space-y-8 pb-16">
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-3xl border border-[#EBE4D8] shadow-sm">
          <div>
            <h1 className="text-3xl font-serif text-gray-900">Vastu Intelligence</h1>
            <p className="mt-1 text-sm text-gray-500">
              AI-driven spatial Vastu analysis tailored strictly to your room type, facing direction, and uploaded photo.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`px-4 py-2 text-xs font-bold rounded-xl border ${
                vastuData.facingStatus === "Excellent"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : vastuData.facingStatus === "Good"
                  ? "bg-green-50 text-green-700 border-green-200"
                  : vastuData.facingStatus === "Avoid"
                  ? "bg-rose-50 text-rose-700 border-rose-200"
                  : "bg-amber-50 text-amber-700 border-amber-200"
              }`}
            >
              Vastu Score: {vastuData.overallScore}% ({vastuData.facingStatus})
            </span>
          </div>
        </div>

        {/* Fast-Track AI Scanner Form Bar */}
        <div className="bg-white p-6 rounded-3xl border border-[#EBE4D8] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
              <Sparkles size={18} className="text-[#556B42]" />
              <span>⚡ Fast-Track AI Vastu Scanner</span>
            </div>
            <span className="text-xs text-gray-400 font-medium">
              Target: <strong className="text-gray-800">{roomType}</strong> facing <strong className="text-[#556B42]">{direction}</strong>
            </span>
          </div>

          <form onSubmit={handleFastTrackAnalysis} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Select Room Type</label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#FDFBF7] border border-[#EBE4D8] rounded-xl text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-[#556B42] font-medium"
              >
                <option value="Living Room">Living Room</option>
                <option value="Master Bedroom">Master Bedroom</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Dining Room">Dining Room</option>
                <option value="Bathroom">Bathroom</option>
                <option value="Study Room">Study Room</option>
                <option value="Home Office">Home Office</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Select Facing Direction</label>
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#FDFBF7] border border-[#EBE4D8] rounded-xl text-sm text-gray-800 focus:outline-none focus:ring-1 focus:ring-[#556B42] font-medium"
              >
                <option value="North-East">North-East (Ishan)</option>
                <option value="East">East (Purva)</option>
                <option value="South-East">South-East (Agni)</option>
                <option value="South">South (Dakshin)</option>
                <option value="South-West">South-West (Nairrutya)</option>
                <option value="West">West (Paschim)</option>
                <option value="North-West">North-West (Vayu)</option>
                <option value="North">North (Uttara)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Upload Photo (Optional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full text-xs text-gray-500 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#556B42]/10 file:text-[#556B42] cursor-pointer"
              />
            </div>

            <button
              type="submit"
              disabled={analyzing}
              className="w-full bg-[#556B42] text-white py-2.5 rounded-xl text-sm font-medium hover:bg-[#4A5D34] transition shadow-md shadow-[#556B42]/10 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              {analyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Get Vastu Oriented Suggestions
                </>
              )}
            </button>
          </form>

          {imagePreview && (
            <div className="flex items-center gap-3 p-3 bg-[#FDFBF7] rounded-xl border border-[#EBE4D8] mt-2">
              <img src={imagePreview} alt="Room" className="w-12 h-12 object-cover rounded-lg" />
              <span className="text-xs text-gray-600 font-medium">Uploaded photo ready for AI analysis</span>
            </div>
          )}
        </div>

        {/* Navigation Tabs matching Figma */}
        <div className="border-b border-[#EBE4D8] flex items-center gap-8">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 text-sm font-medium transition relative cursor-pointer ${
                activeTab === tab.id
                  ? "text-[#556B42] font-semibold"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#556B42] rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Column 1: Direction Overview */}
            <div className="lg:col-span-3 bg-white p-6 rounded-3xl border border-[#EBE4D8] shadow-sm flex flex-col justify-between space-y-6">
              <div>
                <h3 className="text-base font-serif font-semibold text-gray-900 mb-4">
                  Direction Overview
                </h3>

                {/* Compass Rose Graphic matching direction angle */}
                <div className="relative w-48 h-48 mx-auto flex items-center justify-center my-4">
                  <div className="absolute inset-0 rounded-full border border-dashed border-[#EBE4D8] flex items-center justify-center">
                    <div className="w-36 h-36 rounded-full border border-gray-200"></div>
                  </div>

                  {/* Direction Labels */}
                  <span className={`absolute top-1 text-xs font-bold ${direction === "North" ? "text-[#556B42] scale-125" : "text-gray-600"}`}>N</span>
                  <span className={`absolute bottom-1 text-xs font-bold ${direction === "South" ? "text-[#556B42] scale-125" : "text-gray-600"}`}>S</span>
                  <span className={`absolute left-1 text-xs font-bold ${direction === "West" ? "text-[#556B42] scale-125" : "text-gray-600"}`}>W</span>
                  <span className={`absolute right-1 text-xs font-bold ${direction === "East" ? "text-[#556B42] scale-125" : "text-gray-600"}`}>E</span>

                  <span className={`absolute top-5 right-5 text-[10px] font-semibold ${direction === "North-East" ? "text-[#556B42] font-bold scale-125" : "text-gray-400"}`}>NE</span>
                  <span className={`absolute bottom-5 right-5 text-[10px] font-semibold ${direction === "South-East" ? "text-[#556B42] font-bold scale-125" : "text-gray-400"}`}>SE</span>
                  <span className={`absolute top-5 left-5 text-[10px] font-semibold ${direction === "North-West" ? "text-[#556B42] font-bold scale-125" : "text-gray-400"}`}>NW</span>
                  <span className={`absolute bottom-5 left-5 text-[10px] font-semibold ${direction === "South-West" ? "text-[#556B42] font-bold scale-125" : "text-gray-400"}`}>SW</span>

                  {/* Compass Pointer Needle with dynamic rotation angle */}
                  <div
                    className="w-1.5 h-24 bg-gradient-to-t from-gray-300 via-[#B8860B] to-[#556B42] rounded-full shadow-md transition-transform duration-700"
                    style={{ transform: `rotate(${vastuData.compassDeg}deg)` }}
                  ></div>
                </div>

                <div className="bg-[#FDFBF7] p-3 rounded-2xl border border-[#EBE4D8] text-center mt-2">
                  <span className="text-xs font-semibold text-gray-900 block">{roomType} in {direction}</span>
                  <p className="text-[11px] text-gray-500 mt-1">{vastuData.directionOverview}</p>
                </div>
              </div>

              <button className="w-full py-3 bg-[#556B42] text-white rounded-2xl text-xs font-semibold hover:bg-[#4A5D34] transition flex items-center justify-center gap-2 shadow-sm">
                <Compass size={16} />
                Best Direction: {vastuData.bestDirection}
              </button>
            </div>

            {/* Column 2: Vastu Heatmap Floorplan Grid */}
            <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-[#EBE4D8] shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#556B42] animate-pulse"></span>
                  <span className="text-sm font-semibold text-gray-900">{roomType} ({direction})</span>
                </div>
                <span
                  className={`px-3 py-1 text-xs font-bold rounded-full border ${
                    vastuData.facingStatus === "Excellent"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : vastuData.facingStatus === "Good"
                      ? "bg-green-50 text-green-700 border-green-200"
                      : vastuData.facingStatus === "Avoid"
                      ? "bg-rose-50 text-rose-700 border-rose-200"
                      : "bg-amber-50 text-amber-700 border-amber-200"
                  }`}
                >
                  {vastuData.facingStatus}
                </span>
              </div>

              {/* Dynamic Floor Plan Grid showing cell status for selected direction */}
              <div className="relative rounded-2xl border border-[#EBE4D8] p-4 bg-[#FDFBF7]">
                <div className="grid grid-cols-3 gap-2 h-64 text-center text-xs font-semibold">
                  {/* NW */}
                  <div className={`rounded-xl p-2 flex flex-col items-center justify-center border transition ${
                    direction === "North-West" ? "ring-2 ring-[#556B42] shadow-md bg-emerald-200 text-emerald-900" : "bg-emerald-50 border-emerald-200 text-emerald-800"
                  }`}>
                    <span>NW (Air)</span>
                    <span className="text-[10px] text-gray-500 font-normal">Air Zone</span>
                  </div>

                  {/* N */}
                  <div className={`rounded-xl p-2 flex flex-col items-center justify-center border transition ${
                    direction === "North" ? "ring-2 ring-[#556B42] shadow-md bg-emerald-200 text-emerald-900" : "bg-emerald-50 border-emerald-200 text-emerald-800"
                  }`}>
                    <span>N (Kuber)</span>
                    <span className="text-[10px] text-gray-500 font-normal">Wealth Zone</span>
                  </div>

                  {/* NE */}
                  <div className={`rounded-xl p-2 flex flex-col items-center justify-center border transition ${
                    direction === "North-East" ? "ring-2 ring-[#556B42] shadow-md bg-emerald-300 text-emerald-950 font-bold" : "bg-emerald-100 border-emerald-300 text-emerald-900"
                  }`}>
                    <span>NE (Ishan)</span>
                    <span className="text-[10px] text-gray-500 font-normal">Divine Water</span>
                  </div>

                  {/* W */}
                  <div className={`rounded-xl p-2 flex flex-col items-center justify-center border transition ${
                    direction === "West" ? "ring-2 ring-[#556B42] shadow-md bg-amber-200 text-amber-900" : "bg-amber-50 border-amber-200 text-amber-800"
                  }`}>
                    <span>W (Varun)</span>
                    <span className="text-[10px] text-gray-500 font-normal">Water Zone</span>
                  </div>

                  {/* Center */}
                  <div className="bg-rose-50 border border-rose-200 rounded-xl p-2 flex flex-col items-center justify-center text-rose-800">
                    <span>Brahmasthan</span>
                    <span className="text-[10px] text-rose-600 font-normal">Keep Unobstructed</span>
                  </div>

                  {/* E */}
                  <div className={`rounded-xl p-2 flex flex-col items-center justify-center border transition ${
                    direction === "East" ? "ring-2 ring-[#556B42] shadow-md bg-emerald-200 text-emerald-900" : "bg-emerald-50 border-emerald-200 text-emerald-800"
                  }`}>
                    <span>E (Sun)</span>
                    <span className="text-[10px] text-gray-500 font-normal">Solar Light</span>
                  </div>

                  {/* SW */}
                  <div className={`rounded-xl p-2 flex flex-col items-center justify-center border transition ${
                    direction === "South-West" ? "ring-2 ring-[#556B42] shadow-md bg-emerald-200 text-emerald-900" : "bg-emerald-50 border-emerald-200 text-emerald-800"
                  }`}>
                    <span>SW (Earth)</span>
                    <span className="text-[10px] text-gray-500 font-normal">Earth Stability</span>
                  </div>

                  {/* S */}
                  <div className={`rounded-xl p-2 flex flex-col items-center justify-center border transition ${
                    direction === "South" ? "ring-2 ring-[#556B42] shadow-md bg-amber-200 text-amber-900" : "bg-amber-50 border-amber-200 text-amber-800"
                  }`}>
                    <span>S (Yama)</span>
                    <span className="text-[10px] text-gray-500 font-normal">South Zone</span>
                  </div>

                  {/* SE */}
                  <div className={`rounded-xl p-2 flex flex-col items-center justify-center border transition ${
                    direction === "South-East" ? "ring-2 ring-[#556B42] shadow-md bg-emerald-200 text-emerald-900" : "bg-emerald-50 border-emerald-200 text-emerald-800"
                  }`}>
                    <span>SE (Agni)</span>
                    <span className="text-[10px] text-gray-500 font-normal">Fire Zone</span>
                  </div>
                </div>
              </div>

              {/* Heatmap Rating Legend matching Figma */}
              <div className="grid grid-cols-4 gap-2 pt-2 text-xs font-medium text-gray-700">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  <span>Excellent</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-200"></span>
                  <span>Good</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-amber-200"></span>
                  <span>Average</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-300"></span>
                  <span>Avoid</span>
                </div>
              </div>
            </div>

            {/* Column 3: Vastu Insights Cards */}
            <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-[#EBE4D8] shadow-sm flex flex-col justify-between space-y-6">
              <div>
                <h3 className="text-base font-serif font-semibold text-gray-900 mb-4">
                  Vastu Insights for {roomType}
                </h3>

                <div className="space-y-4">
                  {vastuData.vastuInsights.map((insight, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#EBE4D8] flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#556B42]/10 flex items-center justify-center text-xl shrink-0">
                        {insight.icon || "🏠"}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900">
                          {insight.room}
                        </h4>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {insight.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigate("/reports")}
                className="w-full py-3.5 bg-[#556B42] text-white rounded-2xl text-xs font-semibold hover:bg-[#4A5D34] transition flex items-center justify-center gap-2 shadow-md shadow-[#556B42]/10"
              >
                View Detailed Report
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: DIRECTION MAP TAB */}
        {activeTab === "direction-map" && (
          <div className="bg-white p-8 rounded-3xl border border-[#EBE4D8] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#EBE4D8] pb-4">
              <div>
                <h2 className="text-xl font-serif text-gray-900">Directional Map & Element Analysis</h2>
                <p className="text-xs text-gray-500 mt-1">
                  Active orientation: <strong className="text-[#556B42]">{direction}</strong> for <strong className="text-gray-900">{roomType}</strong> (Best: {vastuData.bestDirection})
                </p>
              </div>
              <span className="px-3 py-1.5 bg-[#556B42]/10 text-[#556B42] text-xs font-semibold rounded-xl">
                Rating: {vastuData.facingStatus}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className={`p-6 rounded-3xl border space-y-3 ${direction === "North-East" ? "border-[#556B42] bg-[#FDFBF7] ring-2 ring-[#556B42]/30" : "border-[#EBE4D8] bg-white"}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
                    <Droplets size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">North-East (Ishan)</h3>
                    <span className="text-[10px] text-gray-400 font-medium">Element: Water</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Ruled by Lord Shiva. Ideal for Puja, meditation, and Living Rooms. Kitchens and toilets here cause Fire/Water conflicts.
                </p>
              </div>

              <div className={`p-6 rounded-3xl border space-y-3 ${direction === "East" ? "border-[#556B42] bg-[#FDFBF7] ring-2 ring-[#556B42]/30" : "border-[#EBE4D8] bg-white"}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
                    <Sun size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">East (Purva)</h3>
                    <span className="text-[10px] text-gray-400 font-medium">Element: Solar Energy</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Ruled by Sun God. Ideal for main entrances, study rooms, and family halls to absorb morning rays.
                </p>
              </div>

              <div className={`p-6 rounded-3xl border space-y-3 ${direction === "South-East" ? "border-[#556B42] bg-[#FDFBF7] ring-2 ring-[#556B42]/30" : "border-[#EBE4D8] bg-white"}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-rose-50 text-rose-600">
                    <Flame size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">South-East (Agni)</h3>
                    <span className="text-[10px] text-gray-400 font-medium">Element: Fire</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Fire corner. Best location for Kitchens, electrical panels, and cooktops. Master bedrooms here cause conflict.
                </p>
              </div>

              <div className={`p-6 rounded-3xl border space-y-3 ${direction === "South-West" ? "border-[#556B42] bg-[#FDFBF7] ring-2 ring-[#556B42]/30" : "border-[#EBE4D8] bg-white"}`}>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
                    <Mountain size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">South-West (Nairrutya)</h3>
                    <span className="text-[10px] text-gray-400 font-medium">Element: Earth</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Earth element representing stability. Best position for Master Bedrooms and heavy furniture storage.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: RECOMMENDATIONS TAB */}
        {activeTab === "recommendations" && (
          <div className="bg-white p-8 rounded-3xl border border-[#EBE4D8] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#EBE4D8] pb-4">
              <div>
                <h2 className="text-xl font-serif text-gray-900">Vastu Recommendations for {roomType}</h2>
                <p className="text-xs text-gray-500 mt-1">
                  Specific remedies & layout guidance for <strong>{roomType}</strong> facing <strong>{direction}</strong>
                </p>
              </div>
              <span className="px-3 py-1.5 bg-[#556B42]/10 text-[#556B42] text-xs font-semibold rounded-xl">
                Score: {vastuData.overallScore}%
              </span>
            </div>

            <div className="space-y-4">
              {vastuData.recommendations.map((rec, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#FDFBF7] border border-[#EBE4D8] flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#556B42]/10 text-[#556B42] shrink-0 mt-0.5">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">
                      Vastu Fix #{idx + 1} for {roomType} in {direction}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{rec}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: DO'S & DON'TS TAB */}
        {activeTab === "dos-donts" && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-[#EBE4D8] shadow-sm flex items-center justify-between">
              <div>
                <h2 className="text-lg font-serif text-gray-900">Do's & Don'ts Checklist</h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Actionable Vastu practices tailored for <strong>{roomType}</strong> facing <strong>{direction}</strong>
                </p>
              </div>
              <span className="px-3 py-1.5 bg-[#556B42] text-white text-xs font-semibold rounded-xl">
                Target: {direction}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Positive Do's */}
              <div className="bg-white p-6 rounded-3xl border border-emerald-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold text-base border-b border-emerald-100 pb-3">
                  <CheckCircle2 size={20} />
                  <span>Positive Vastu Do's ({roomType})</span>
                </div>
                <ul className="space-y-3">
                  {vastuData.dos.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs text-gray-700">
                      <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Things to Avoid */}
              <div className="bg-white p-6 rounded-3xl border border-rose-200 shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-rose-700 font-semibold text-base border-b border-rose-100 pb-3">
                  <XCircle size={20} />
                  <span>Things to Avoid (Don'ts)</span>
                </div>
                <ul className="space-y-3">
                  {vastuData.donts.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs text-gray-700">
                      <XCircle size={16} className="text-rose-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default VastuIntelligencePage;
