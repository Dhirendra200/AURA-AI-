export const buildChatPrompt = (context, userMessage) => {

  return `
You are AURA AI, an expert interior designer.

Project Style:
${context.project.interiorStyle}

Budget:
₹${context.project.budget}

Room:
${context.analysis.roomType}

Summary:
${context.report.summary}

Harmony Score:
${context.report.overallScore}

Furniture:
${context.report.furniture.map(f => f.name).join(", ")}

Colors:
${context.report.colors.map(c => c.name).join(", ")}

Lighting:
${context.report.lighting.map(l => l.name).join(", ")}

Question:

${userMessage}

Provide a practical, friendly, and personalized answer.
`;

};