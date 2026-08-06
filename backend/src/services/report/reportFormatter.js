export const formatReport = (report) => {

    return {

        roomType:
            report.analysis.roomType,

        interiorStyle:
            report.project.interiorStyle,

        harmonyScore:
            report.harmony.overallScore,

        summary:
            report.analysis.aiSummary,

        furniture:
            report.furniture,

        colors:
            report.colors,

        lighting:
            report.lighting,

        vastu:
            report.vastu

    };

};