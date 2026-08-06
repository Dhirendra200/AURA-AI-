import Lighting from "../../models/Lighting.js";

export const getLightingRecommendations = async (
  roomType,
  style,
  budget
) => {

  return await Lighting.find({

    roomTypes: roomType,

    styles: style,

    budgets: budget,

    isRecommended: true

  });

};