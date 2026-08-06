import VastuKnowledge from "../../models/VastuKnowledge.js";

export const getVastuRecommendations = async (roomType) => {

    const rules = await VastuKnowledge.find({

        roomType

    });

    return rules;

};