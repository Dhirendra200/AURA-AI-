import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";

import useRooms from "../hooks/useRooms";

const roomTypes = [
  { value: "Bedroom", label: "Bedroom" },
  { value: "Living Room", label: "Living Room" },
  { value: "Kitchen", label: "Kitchen" },
  { value: "Dining Room", label: "Dining Room" },
  { value: "Bathroom", label: "Bathroom" },
  { value: "Study Room", label: "Study Room" },
  { value: "Balcony", label: "Balcony" },
  { value: "Office", label: "Office" },
];

const directions = [
  { value: "North", label: "North" },
  { value: "North-East", label: "North-East" },
  { value: "East", label: "East" },
  { value: "South-East", label: "South-East" },
  { value: "South", label: "South" },
  { value: "South-West", label: "South-West" },
  { value: "West", label: "West" },
  { value: "North-West", label: "North-West" },
];

const RoomForm = ({
  mode = "create",
  room = null,
  projectId,
}) => {
  const navigate = useNavigate();

  const {
    loading,
    createNewRoom,
    editRoom,
  } = useRooms();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm({
    defaultValues: {
      roomName: "",
      roomType: "",
      direction: "",
      length: "",
      width: "",
      height: "",
      windows: 0,
      doors: 1,
    },
  });

  useEffect(() => {
    if (mode === "edit" && room) {
      reset({
        roomName: room.roomName,
        roomType: room.roomType,
        direction: room.direction,
        length: room.dimensions.length,
        width: room.dimensions.width,
        height: room.dimensions.height,
        windows: room.windows,
        doors: room.doors,
      });
    }
  }, [mode, room, reset]);

  const onSubmit = async (data) => {
    const payload = {
      projectId,

      roomName: data.roomName,

      roomType: data.roomType,

      direction: data.direction,

      dimensions: {
        length: Number(data.length),
        width: Number(data.width),
        height: Number(data.height),
      },

      windows: Number(data.windows),

      doors: Number(data.doors),
    };

    try {
      let response;

      if (mode === "edit") {
        response = await editRoom(
          room._id,
          payload,
        );

        toast.success(
          "Room updated successfully.",
        );
      } else {
        response =
          await createNewRoom(payload);

        toast.success(
          "Room created successfully.",
        );
      }

      navigate(`/rooms/${response._id}`);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Operation failed.",
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8"
    >
      <Input
        label="Room Name"
        required
        {...register("roomName")}
      />

      <div className="grid gap-6 md:grid-cols-2">

        <Select
          label="Room Type"
          options={roomTypes}
          {...register("roomType")}
        />

        <Select
          label="Direction"
          options={directions}
          {...register("direction")}
        />

      </div>

      <div className="grid gap-6 md:grid-cols-3">

        <Input
          type="number"
          label="Length"
          {...register("length")}
        />

        <Input
          type="number"
          label="Width"
          {...register("width")}
        />

        <Input
          type="number"
          label="Height"
          {...register("height")}
        />

      </div>

      <div className="grid gap-6 md:grid-cols-2">

        <Input
          type="number"
          label="Windows"
          {...register("windows")}
        />

        <Input
          type="number"
          label="Doors"
          {...register("doors")}
        />

      </div>

      <Button
        type="submit"
        loading={loading}
      >
        {mode === "edit"
          ? "Update Room"
          : "Create Room"}
      </Button>
    </form>
  );
};

export default RoomForm;