import { motion } from "framer-motion";
import {
  FolderKanban,
  Upload,
  Sparkles,
  Palette,
  Lightbulb,
  FileText,
} from "lucide-react";

const iconMap = {
  project: FolderKanban,
  upload: Upload,
  analysis: Sparkles,
  color: Palette,
  lighting: Lightbulb,
  report: FileText,
};

const colorMap = {
  project: "bg-indigo-500/20 text-indigo-400",
  upload: "bg-emerald-500/20 text-emerald-400",
  analysis: "bg-amber-500/20 text-amber-400",
  color: "bg-pink-500/20 text-pink-400",
  lighting: "bg-yellow-500/20 text-yellow-400",
  report: "bg-rose-500/20 text-rose-400",
};

const ActivityTimeline = ({
  activities = [],
}) => {
  return (
    <section className="rounded-3xl border border-white/10 bg-[#111827] p-6">

      {/* Header */}

      <div className="mb-8">

        <h2 className="text-2xl font-bold text-white">
          Activity Timeline
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Track everything you've done in AURA.
        </p>

      </div>

      {/* Empty */}

      {activities.length === 0 ? (

        <div className="py-12 text-center">

          <p className="text-gray-400">
            No activity yet.
          </p>

        </div>

      ) : (

        <div className="space-y-6">

          {activities.map((activity, index) => {
            const Icon =
              iconMap[activity.type];

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: -20,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.05,
                }}
                className="relative flex gap-5"
              >

                {/* Timeline */}

                <div className="flex flex-col items-center">

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${
                      colorMap[
                        activity.type
                      ]
                    }`}
                  >
                    <Icon size={20} />
                  </div>

                  {index !==
                    activities.length -
                      1 && (
                    <div className="mt-2 h-full w-px bg-white/10" />
                  )}

                </div>

                {/* Content */}

                <div className="flex-1 rounded-2xl border border-white/10 bg-[#0D1323] p-5">

                  <h3 className="font-semibold text-white">
                    {activity.title}
                  </h3>

                  <p className="mt-2 text-sm text-gray-400">
                    {activity.description}
                  </p>

                  <span className="mt-4 block text-xs text-gray-500">
                    {activity.time}
                  </span>

                </div>

              </motion.div>
            );
          })}

        </div>

      )}

    </section>
  );
};

export default ActivityTimeline;