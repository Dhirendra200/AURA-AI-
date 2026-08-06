export const formatChatResponse = (text) => {
  return {
    reply: text.trim(),
    generatedAt: new Date(),
  };
};