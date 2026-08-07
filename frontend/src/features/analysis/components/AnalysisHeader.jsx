import Button from "../../../components/ui/Button";
import { Sparkles } from "lucide-react";

const AnalysisHeader = ({
  loading,
  onAnalyze,
}) => {
  return (
    <div className="mb-8 flex items-center justify-between rounded-3xl border border-white/10 bg-[#111827] p-8">

      <div>
        <h1 className="text-4xl font-bold text-white">
          AI Interior Analysis
        </h1>

        <p className="mt-2 text-gray-400">
          Analyze this room using Gemini AI.
        </p>
      </div>

      <Button
        loading={loading}
        onClick={onAnalyze}
      >
        <Sparkles size={18} />
        Analyze Room
      </Button>

    </div>
  );
};

export default AnalysisHeader;