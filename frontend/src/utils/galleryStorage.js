const getStorageKey = (userId) => {
  let id = userId;
  if (!id) {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        id = parsed?._id || parsed?.id;
      }
    } catch (e) {
      // ignore parse error
    }
  }
  return id ? `aura_design_gallery_${id}` : null;
};

export const getSavedGalleryDesigns = (userId) => {
  try {
    const key = getStorageKey(userId);

    // Clean up old legacy shared key if present in browser storage
    if (localStorage.getItem("aura_design_gallery")) {
      localStorage.removeItem("aura_design_gallery");
    }

    if (!key) {
      return [];
    }

    const raw = localStorage.getItem(key);
    if (!raw) {
      return [];
    }

    const items = JSON.parse(raw);
    if (!Array.isArray(items)) return [];

    // Filter out any leftover mock sample items ("sample-1", "sample-2", etc.)
    const cleanItems = items.filter(
      (item) => item && item.id && !String(item.id).startsWith("sample")
    );

    // If mock items were purged, update localStorage immediately
    if (cleanItems.length !== items.length) {
      localStorage.setItem(key, JSON.stringify(cleanItems));
    }

    return cleanItems;
  } catch (e) {
    console.error("Error reading gallery storage:", e);
    return [];
  }
};

export const saveDesignToGallery = (design, userId) => {
  try {
    const key = getStorageKey(userId);
    if (!key) return null;

    const current = getSavedGalleryDesigns(userId);
    const newDesign = {
      id: design.id || `design_${Date.now()}`,
      title: design.title || `${design.interiorStyle} ${design.roomType}`,
      roomType: design.roomType || "Living Room",
      interiorStyle: design.interiorStyle || "Modern",
      prompt: design.prompt || "",
      imageUrl: design.imageUrl,
      createdAt: new Date().toISOString(),
    };

    // Prepend new design
    const updated = [newDesign, ...current.filter((item) => item.id !== newDesign.id)];
    localStorage.setItem(key, JSON.stringify(updated));
    return newDesign;
  } catch (e) {
    console.error("Error saving design to gallery:", e);
    return null;
  }
};

export const deleteDesignFromGallery = (id, userId) => {
  try {
    const key = getStorageKey(userId);
    if (!key) return [];

    const current = getSavedGalleryDesigns(userId);
    const updated = current.filter((item) => item.id !== id);
    localStorage.setItem(key, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error("Error deleting design from gallery:", e);
    return [];
  }
};
