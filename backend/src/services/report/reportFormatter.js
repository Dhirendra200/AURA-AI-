export const formatReport = (report) => {
    if (!report) {
        throw new Error("Report data is required.");
    }

    return {
        roomType: 
            report.analysis?.roomType ?? "N/A",

        interiorStyle: 
            report.project?.interiorStyle ?? "N/A",

        harmonyScore: 
            report.analysis?.harmonyScore ?? report.harmony?.overallScore ?? 0,

        summary: 
            report.analysis?.aiSummary ?? "No summary available.",

        furniture: 
            report.furniture ?? [],

        colors: 
            report.colors ?? [],

        lighting: 
            report.lighting ?? [],

        vastu: 
            report.vastu ?? {}
    };
};