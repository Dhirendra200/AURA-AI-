import ColorPalette from "../../models/ColorPalette.js";

export const getColorRecommendations = async (
  roomType,
  style,
  budgetCategory
) => {

  return await ColorPalette.find({

    roomTypes: {
      $regex: new RegExp(`^${roomType}$`, "i"),
    },

    style: {
      $regex: new RegExp(`^${style}$`, "i"),
    },

    budgets: budgetCategory,

    isRecommended: true,

  });

};