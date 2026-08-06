import { useNavigate } from "react-router-dom";
import { Home } from "lucide-react";

const RoomCard = ({ room }) => {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111827] p-6">

      <div className="mb-5 flex items-center justify-between">

        <div className="rounded-xl bg-indigo-500/10 p-3">
          <Home
            size={24}
            className="text-indigo-400"
          />
        </div>

        <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-sm text-indigo-300">
          {room.status}
        </span>

      </div>

      <h2 className="text-xl font-semibold text-white">
        {room.roomName}
      </h2>

      <p className="mt-2 text-gray-400">
        {room.roomType}
      </p>

      <button
        onClick={() =>
          navigate(`/rooms/${room._id}`)
        }
        className="mt-6 w-full rounded-xl bg-indigo-600 py-3 text-white hover:bg-indigo-700"
      >
        Open Room
      </button>

    </div>
  );
};

export default RoomCard;