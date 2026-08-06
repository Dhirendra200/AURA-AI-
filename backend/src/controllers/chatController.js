import Chat from "../models/Chat.js";

import { askAura } from "../services/chat/chatService.js";

export const chatWithAura = async (req, res) => {
  try {

    const { roomId } = req.params;

    const { message } = req.body;

    if (!message || message.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Message is required.",
      });
    }

    // Save User Message
    await Chat.create({
      room: roomId,
      user: req.user._id,
      role: "user",
      message,
    });

    // Ask AI
    const aiResponse = await askAura(roomId, message);

    // Save Assistant Response
    await Chat.create({
      room: roomId,
      user: req.user._id,
      role: "assistant",
      message: aiResponse.reply,
    });

    return res.status(200).json({
      success: true,
      reply: aiResponse.reply,
      generatedAt: aiResponse.generatedAt,
    });

  } catch (error) {

    console.error("Chat Controller Error");
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};