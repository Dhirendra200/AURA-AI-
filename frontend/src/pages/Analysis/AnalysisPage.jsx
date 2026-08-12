import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import DashboardLayout from "../../layouts/DashboardLayout";
import Loader from "../../components/ui/Loader";
import EmptyState from "../../components/ui/EmptyState";

import useAnalysis from "../../features/analysis/hooks/useAnalysis";
import useRooms from "../../features/room/hooks/useRooms";

import AnalysisHeader from "../../features/analysis/components/AnalysisHeader";
import HarmonyScoreCard from "../../features/analysis/components/HarmonyScoreCard";
import ColorPalette from "../../features/analysis/components/ColorPalette";
import FurnitureCard from "../../features/analysis/components/FurnitureCard";
import LightingCard from "../../features/analysis/components/LightingCard";
import StrengthsCard from "../../features/analysis/components/StrengthsCard";
import ImprovementsCard from "../../features/analysis/components/ImprovementsCard";
import VastuCard from "../../features/analysis/components/VastuCard";
import AISummaryCard from "../../features/analysis/components/AISummaryCard";

const AnalysisPage = () => {
  const navigate = useNavigate();
  const params = useParams();
  const { rooms, fetchRooms } = useRooms();

  const [targetRoomId, setTargetRoomId] = useState(params.roomId || null);

  useEffect(() => {
    if (params.roomId) {
      setTargetRoomId(params.roomId);
    } else {
      const projId = params.id || params.projectId;
      if (projId) {
        fetchRooms(projId);
      }
    }
  }, [params.roomId, params.id, params.projectId, fetchRooms]);

  useEffect(() => {
    if (!targetRoomId && rooms && rooms.length > 0) {
      setTargetRoomId(rooms[0]._id);
    }
  }, [rooms, targetRoomId]);

  const { loading, error, analysis, runAnalysis } = useAnalysis();

  const handleAnalyze = async () => {
    const roomIdToUse = targetRoomId || (rooms && rooms.length > 0 ? rooms[0]._id : null);
    if (!roomIdToUse) {
      toast.error("No room found for analysis. Please create a room first.");
      return;
    }

    try {
      await runAnalysis(roomIdToUse);
      toast.success("Room analyzed successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Analysis failed.");
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <Loader text="Analyzing Room..." />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <AnalysisHeader loading={loading} onAnalyze={handleAnalyze} />

      {error && (
        <div className="mb-8 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
          {error}
        </div>
      )}

      {!analysis ? (
        <EmptyState
          title="No Analysis Available"
          description="Click 'Analyze Room' to generate AI insights for your room."
          buttonText="Analyze Now"
          onAction={handleAnalyze}
        />
      ) : (
        <div className="space-y-8">
          <HarmonyScoreCard score={analysis.harmonyScore} />

          <div className="grid gap-8 lg:grid-cols-2">
            <ColorPalette colors={analysis.colors} />
            <FurnitureCard furniture={analysis.furniture} />
            <LightingCard lighting={analysis.lighting} />
            <StrengthsCard strengths={analysis.strengths} />
            <ImprovementsCard improvements={analysis.improvements} />
            <VastuCard recommendations={analysis.vastuRecommendations} />
          </div>

          <AISummaryCard
            summary={analysis.aiSummary}
            idealRoomImagePrompt={analysis.idealRoomImagePrompt}
          />
        </div>
      )}
    </DashboardLayout>
  );
};

export default AnalysisPage;