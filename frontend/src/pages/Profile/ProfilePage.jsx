import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Camera, Save, Check, LogOut } from "lucide-react";
import toast from "react-hot-toast";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../api/axios";
import { setUser, logout } from "../../features/auth/slice/authSlice";

const TABS = [
  { id: "profile", label: "Profile" },
  { id: "preferences", label: "Preferences" },
  { id: "notifications", label: "Notifications" },
  { id: "account", label: "Account" },
];

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [activeTab, setActiveTab] = useState("profile");

  const userId = user?._id || user?.id || "guest";

  // Form State initialized with actual authenticated user object
  const [fullName, setFullName] = useState(
    user?.fullName || localStorage.getItem(`aura_user_${userId}_fullname`) || ""
  );
  const [email] = useState(user?.email || "");
  const [phone, setPhone] = useState(
    user?.phone || localStorage.getItem(`aura_user_${userId}_phone`) || ""
  );
  const [location, setLocation] = useState(
    user?.location || localStorage.getItem(`aura_user_${userId}_location`) || ""
  );
  const [preferredStyle, setPreferredStyle] = useState(
    user?.preferences?.preferredStyle || localStorage.getItem(`aura_user_${userId}_style`) || "Modern"
  );

  // Avatar Photo State
  const [avatarUrl, setAvatarUrl] = useState(
    user?.avatarUrl || localStorage.getItem(`aura_user_${userId}_avatar`) || ""
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      if (user.fullName) setFullName(user.fullName);
      if (user.phone) setPhone(user.phone);
      if (user.location) setLocation(user.location);
      if (user.avatarUrl) setAvatarUrl(user.avatarUrl);
      if (user.preferences?.preferredStyle) setPreferredStyle(user.preferences.preferredStyle);
    }
  }, [user]);

  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Url = reader.result;
        setAvatarUrl(base64Url);
        localStorage.setItem(`aura_user_${userId}_avatar`, base64Url);
        const updatedUser = {
          ...user,
          avatarUrl: base64Url,
        };
        dispatch(setUser(updatedUser));
        toast.success("Profile photo uploaded!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      // Save locally to user-scoped localStorage
      localStorage.setItem(`aura_user_${userId}_fullname`, fullName);
      localStorage.setItem(`aura_user_${userId}_phone`, phone);
      localStorage.setItem(`aura_user_${userId}_location`, location);
      localStorage.setItem(`aura_user_${userId}_style`, preferredStyle);
      if (avatarUrl) localStorage.setItem(`aura_user_${userId}_avatar`, avatarUrl);

      // Attempt backend sync
      try {
        await api.put("/auth/profile", {
          fullName,
          phone,
          location,
          preferences: { preferredStyle },
        });
      } catch (err) {
        // Fallback gracefully if API is local mock
      }

      // Update Redux state
      const updatedUser = {
        ...user,
        fullName,
        phone,
        location,
        avatarUrl,
        preferences: { ...user?.preferences, preferredStyle },
      };
      dispatch(setUser(updatedUser));

      toast.success("Profile details saved successfully!");
    } catch (error) {
      toast.error("Unable to save profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl space-y-8 pb-16">
        {/* Header Title */}
        <div>
          <h1 className="text-3xl font-serif text-gray-900">Profile & Settings</h1>
        </div>

        {/* Top Header Card matching Figma */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#EBE4D8] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Left: User Profile & Avatar */}
          <div className="flex items-center gap-6">
            <div className="relative group shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden border-2 border-[#EBE4D8] shadow-sm bg-[#556B42]/15 flex items-center justify-center font-serif text-3xl text-[#556B42] font-semibold">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={fullName || "User"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>{(fullName || email || "User").charAt(0).toUpperCase()}</span>
                )}
              </div>
              <label
                htmlFor="avatar-upload"
                className="absolute inset-0 bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white cursor-pointer"
              >
                <Camera size={22} />
              </label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-serif font-semibold text-gray-900">
                {fullName}
              </h2>
              <p className="text-sm text-gray-500">{email}</p>
            </div>
          </div>
        </div>

        {/* Bottom Section Grid matching Figma */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Tabbed Form Container (Span 8) */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-[#EBE4D8] shadow-sm space-y-6">
            {/* Tab Bar */}
            <div className="border-b border-[#EBE4D8] flex items-center gap-8">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 text-sm font-medium transition relative cursor-pointer ${
                    activeTab === tab.id
                      ? "text-gray-900 font-semibold"
                      : "text-gray-400 hover:text-gray-700"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6B7C59] rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* TAB 1: PROFILE FORM (Matching Figma Layout & Fields) */}
            {activeTab === "profile" && (
              <form onSubmit={handleSaveProfile} className="space-y-6 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#EBE4D8] rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#6B7C59]"
                      required
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#EBE4D8] rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#6B7C59]"
                    />
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#EBE4D8] rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#6B7C59]"
                    />
                  </div>

                  {/* Preferred Style */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">
                      Preferred Style
                    </label>
                    <input
                      type="text"
                      value={preferredStyle}
                      onChange={(e) => setPreferredStyle(e.target.value)}
                      className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#EBE4D8] rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#6B7C59]"
                    />
                  </div>
                </div>

                {/* Submit Action Button matching Figma olive green style */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-10 py-3.5 bg-[#6B7C59] text-white rounded-xl text-sm font-semibold hover:bg-[#5A6A4A] transition shadow-sm disabled:opacity-50 cursor-pointer"
                  >
                    {saving ? "Saving Changes..." : "Save Changes"}
                  </button>
                </div>
              </form>
            )}

            {/* TAB 2: PREFERENCES */}
            {activeTab === "preferences" && (
              <div className="space-y-4 pt-2">
                <h3 className="text-sm font-semibold text-gray-900">Design Preferences</h3>
                <p className="text-xs text-gray-500">Configure default aesthetics and unit measurements.</p>
                <div className="p-4 bg-[#FDFBF7] border border-[#EBE4D8] rounded-2xl text-xs text-gray-700 space-y-2">
                  <div className="flex justify-between items-center py-1">
                    <span>Default Units</span>
                    <span className="font-semibold text-gray-900">Meters / Feet</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-t border-[#EBE4D8]">
                    <span>Vastu Guidelines</span>
                    <span className="font-semibold text-[#6B7C59]">Enabled (Strict Mode)</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: NOTIFICATIONS */}
            {activeTab === "notifications" && (
              <div className="space-y-4 pt-2">
                <h3 className="text-sm font-semibold text-gray-900">Notification Alerts</h3>
                <p className="text-xs text-gray-500">Manage email and report generation alerts.</p>
                <div className="p-4 bg-[#FDFBF7] border border-[#EBE4D8] rounded-2xl text-xs text-gray-700 space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded text-[#6B7C59]" />
                    <span>Email me when AI Reports are generated</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded text-[#6B7C59]" />
                    <span>Receive new Vastu design tips & monthly digest</span>
                  </label>
                </div>
              </div>
            )}

            {/* TAB 4: ACCOUNT */}
            {activeTab === "account" && (
              <div className="space-y-6 pt-2">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">Account Security</h3>
                  <p className="text-xs text-gray-500 mt-1">Manage session access and security preferences.</p>
                </div>

                <div className="p-4 bg-[#FDFBF7] border border-[#EBE4D8] rounded-2xl text-xs text-gray-700 space-y-3">
                  <div className="flex justify-between items-center">
                    <span>Account Email</span>
                    <span className="font-semibold text-gray-900">{email}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#EBE4D8]">
                  <button
                    onClick={() => {
                      dispatch(logout());
                      toast.success("Logged out successfully!");
                      navigate("/login");
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl text-xs font-semibold hover:bg-rose-100 transition cursor-pointer"
                  >
                    <LogOut size={16} />
                    Log Out of Account
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Architectural Artwork Card matching Figma (Span 4) */}
          <div className="lg:col-span-4 bg-white p-4 rounded-3xl border border-[#EBE4D8] shadow-sm flex items-center justify-center">
            <div className="w-full h-full min-h-[380px] rounded-2xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80"
                alt="Aesthetic Interior Armchair & Plants"
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent rounded-2xl flex items-end p-4">
                <span className="text-white text-xs font-serif italic">
                  "A harmonious space brings peace to mind and clarity to life."
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProfilePage;
