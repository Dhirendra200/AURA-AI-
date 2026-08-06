import Room from "../../models/Room.js";
import Project from "../../models/Project.js";
import Analysis from "../../models/Analysis.js";
import SmartReport from "../../models/SmartReport.js";
import Chat from "../../models/Chat.js";

export const buildChatContext = async (roomId) => {

  const room = await Room.findById(roomId);

  const project = await Project.findById(room.project);

  const analysis = await Analysis.findOne({
    room: roomId,
  });

  const report = await SmartReport.findOne({
    room: roomId,
  });

  const history = await Chat.find({
    room: roomId,
  })
    .sort({ createdAt: 1 })
    .limit(20);

  return {
    room,
    project,
    analysis,
    report,
    history,
  };

};