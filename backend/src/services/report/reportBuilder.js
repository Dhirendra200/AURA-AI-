import Analysis from "../../models/Analysis.js";
import HarmonyReport from "../../models/HarmonyReport.js";
import Furniture from "../../models/Furniture.js";
import ColorPalette from "../../models/ColorPalette.js";
import Lighting from "../../models/Lighting.js";
import VastuKnowledge from "../../models/VastuKnowledge.js";
import Project from "../../models/Project.js";
import Room from "../../models/Room.js";

import { getBudgetCategory } from "../../utils/budgetHelper.js";
import { calculateHarmony } from "../harmony/harmonyCalculator.js";

export const buildReport = async (roomId) => {
    const room = await Room.findById(roomId);
    if (!room) {
        throw new Error("Room not found.");
    }

    const project = await Project.findById(room.project);
    if (!project) {
        throw new Error("Project not found.");
    }

    const analysis = await Analysis.findOne({ room: roomId });
    if (!analysis) {
        throw new Error("AI analysis not found for this room. Please run AI Analysis first.");
    }

    // Auto-generate or sync harmony report with AI analysis
    let harmony = await HarmonyReport.findOne({ room: roomId });
    const harmonyResult = calculateHarmony(analysis, room);
    if (!harmony) {
        harmony = await HarmonyReport.create({
            room: room._id,
            overallScore: harmonyResult.overallScore,
            scores: harmonyResult.scores,
            strengths: harmonyResult.strengths,
            improvements: harmonyResult.improvements,
        });
    } else {
        harmony.overallScore = harmonyResult.overallScore;
        harmony.scores = harmonyResult.scores;
        harmony.strengths = harmonyResult.strengths;
        harmony.improvements = harmonyResult.improvements;
        await harmony.save();
    }

    const budget = getBudgetCategory(project.budget);

    const furniture = await Furniture.find({
        roomTypes: analysis.roomType,
        styles: project.interiorStyle,
        budgets: budget,
        isRecommended: true
    });

    const colors = await ColorPalette.find({
        roomTypes: analysis.roomType,
        style: project.interiorStyle,
        budgets: budget,
        isRecommended: true
    });

    const lighting = await Lighting.find({
        roomTypes: analysis.roomType,
        styles: project.interiorStyle,
        budgets: budget,
        isRecommended: true
    });

    const vastu = await VastuKnowledge.find({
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