import SmartReport from "../../models/SmartReport.js";

export const saveReport = async (report) => {
    if (!report || !report.room || !report.harmony) {
        throw new Error("Invalid report data provided for saving.");
    }

    let existing = await SmartReport.findOne({
        room: report.room._id
    });

    const scoreToSave = report.analysis?.harmonyScore ?? report.harmony?.overallScore ?? 0;
    const improvedUrlToSave = report.improvedImageUrl || report.analysis?.improvedImageUrl || "";

    if (existing) {
        Object.assign(existing, report);
        existing.overallScore = scoreToSave;
        if (improvedUrlToSave) existing.improvedImageUrl = improvedUrlToSave;
        await existing.save();
        return existing;
    }

    return await SmartReport.create({
        room: report.room._id,
        project: report.project._id,
        analysis: report.analysis,
        harmony: report.harmony,
        furniture: report.furniture,
        colors: report.colors,
        lighting: report.lighting,
        vastu: report.vastu,
        summary: report.summary,
        overallScore: scoreToSave,
        improvedImageUrl: improvedUrlToSave
    });
};