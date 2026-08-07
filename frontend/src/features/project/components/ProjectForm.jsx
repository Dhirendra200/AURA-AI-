import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProjectForm = ({ initialData = {}, onSubmit, loading = false }) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    projectName: initialData.projectName || "",
    budget: initialData.budget || "",
    roomCount: initialData.roomCount || 1,
    interiorStyle: initialData.interiorStyle || "",
    description: initialData.description || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "budget" || name === "roomCount" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Project Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Project Name *
        </label>
        <input
          type="text"
          name="projectName"
          required
          minLength={3}
          maxLength={100}
          value={formData.projectName}
          onChange={handleChange}
          placeholder="e.g., Modern Apartment Interior"
          className="w-full px-4 py-3 bg-white border border-[#EBE4D8] rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#556B42]/50 focus:border-[#556B42]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Budget */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Budget ($) *
          </label>
          <input
            type="number"
            name="budget"
            required
            min="0"
            value={formData.budget}
            onChange={handleChange}
            placeholder="e.g., 15000"
            className="w-full px-4 py-3 bg-white border border-[#EBE4D8] rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#556B42]/50 focus:border-[#556B42]"
          />
        </div>

        {/* Room Count */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Room Count *
          </label>
          <input
            type="number"
            name="roomCount"
            required
            min="1"
            value={formData.roomCount}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-white border border-[#EBE4D8] rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#556B42]/50 focus:border-[#556B42]"
          />
        </div>
      </div>

      {/* Interior Style (Matched strictly to backend schema enums) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Interior Style *
        </label>
        <select
          name="interiorStyle"
          required
          value={formData.interiorStyle}
          onChange={handleChange}
          className="w-full px-4 py-3 bg-white border border-[#EBE4D8] rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#556B42]/50 focus:border-[#556B42]"
        >
          <option value="">Select an interior style</option>
          <option value="Modern">Modern[cite: 5]</option>
          <option value="Minimalist">Minimalist[cite: 5]</option>
          <option value="Contemporary">Contemporary[cite: 5]</option>
          <option value="Scandinavian">Scandinavian[cite: 5]</option>
          <option value="Industrial">Industrial[cite: 5]</option>
          <option value="Traditional">Traditional[cite: 5]</option>
          <option value="Bohemian">Bohemian[cite: 5]</option>
          <option value="Japandi">Japandi[cite: 5]</option>
        </select>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          name="description"
          rows="4"
          maxLength={500}
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe your interior design project..."
          className="w-full px-4 py-3 bg-white border border-[#EBE4D8] rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#556B42]/50 focus:border-[#556B42]"
        ></textarea>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-4 pt-4">
        <button
          type="button"
          onClick={() => navigate("/projects")}
          className="px-6 py-3 rounded-xl border border-[#EBE4D8] text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-xl bg-[#556B42] text-sm font-medium text-white hover:bg-[#4A5D34] transition shadow-md shadow-[#556B42]/10 disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Project"}
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;