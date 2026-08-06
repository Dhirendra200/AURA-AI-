import RoomCard from "./RoomCard";

const RoomGrid = ({ rooms = [] }) => {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {rooms.map((room) => (
        <RoomCard
          key={room._id}
          room={room}
        />
      ))}
    </div>
  );
};

export default RoomGrid;