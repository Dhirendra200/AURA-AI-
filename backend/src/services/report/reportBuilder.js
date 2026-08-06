import Analysis from "../../models/Analysis.js";
import HarmonyReport from "../../models/HarmonyReport.js";
import Furniture from "../../models/Furniture.js";
import ColorPalette from "../../models/ColorPalette.js";
import Lighting from "../../models/Lighting.js";
import VastuKnowledge from "../../models/VastuKnowledge.js";
import Project from "../../models/Project.js";
import Room from "../../models/Room.js";

import { getBudgetCategory } from "../../utils/budgetHelper.js";

export const buildReport = async (roomId) => {

    const room = await Room.findById(roomId);

    const project = await Project.findById(room.project);

    const analysis =
        await Analysis.findOne({
            room: roomId,
        });

    const harmony =
        await HarmonyReport.findOne({
            room: roomId,
        });

    const budget =
        getBudgetCategory(project.budget);

    const furniture =
        await Furniture.find({

            roomTypes: analysis.roomType,

            styles: project.interiorStyle,

            budgets: budget,

            isRecommended: true

        });

    const colors =
        await ColorPalette.find({

            roomTypes: analysis.roomType,

            style: project.interiorStyle,

            budgets: budget,

            isRecommended: true

        });

    const lighting =
        await Lighting.find({

            roomTypes: analysis.roomType,

            styles: project.interiorStyle,

            budgets: budget,

            isRecommended: true

        });

    const vastu =
        await VastuKnowledge.find({

            roomType: analysis.roomType

        });

    return {

        room,

        project,

        analysis,

        harmony,

        furniture,

        colors,

        lighting,

        vastu

    };

};