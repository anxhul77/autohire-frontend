import { useDispatch, useSelector } from "react-redux";
import Sidebar from "../Sidebar/Sidebar";
import RoomCard from "./RoomCard";
import { useEffect, useState } from "react";
import StatsCard from "../Stats/StatsCard";
import JobForm from "../../Jobform";
import Header from "../Header/Header";
import { createRoom, getRoomsByManager } from "../../../store/actions";
import Dashboard from "../pages/Dashboard";
import { connectWebSocket, subscribe, unsubscribe, send } from "../../network/websocket";

function RoomList() {
  const { rooms } = useSelector((state) => state.room);
  const { id } = useSelector((state) => state.auth.user.manager);

  const dispatch = useDispatch();

  const [showForm, setShowForm] = useState(false);
  const [dashboard, setDashboard] = useState(false);
  const [currroom, setCurrRoom] = useState(null);

  // --------------------------
  // CONNECT WS + LISTEN EVENTS
  // --------------------------
  useEffect(() => {
    connectWebSocket();

    const wsHandler = (msg) => {
      console.log("📩 WS Event:", msg);

      // Backend says: a room was created (Kafka event)
      if (msg.type === "room_created") {
        console.log("🔥 WS → Room Created");

        const newRoom = msg.data;

        setCurrRoom(newRoom);
        setDashboard(true);

        // ---- FIX: real WS subscribe ----
        send({
          type: "subscribe",
          roomId: newRoom.roomId,
        });
      }
    };

    subscribe(wsHandler);
    return () => unsubscribe(wsHandler);
  }, []);

  // --------------------
  // FETCH ROOMS
  // --------------------
  useEffect(() => {
    dispatch(getRoomsByManager(id));
  }, []);

  // ---------------------
  // CREATE ROOM
  // ---------------------
  function handleJobSubmit(data) {
    const managerId = id;

    const formatted = {
      roomName: data.roomName,
      description: data.description,
      requiredExperience: Number(data.experience),
      requiredSkills: data.skills ? data.skills.split(",").map((s) => s.trim()) : [],
      managerId,
      location: data.location || ""
    };

    dispatch(createRoom(formatted));
    setShowForm(false);
    setDashboard(true);
  }

  // -------------------------
  // OPEN DASHBOARD FOR ROOM
  // -------------------------
  function onClickOpenDashboard(room) {
    return () => {
      setCurrRoom(room);
      setDashboard(true);

      // ---- FIX: REAL WEBSOCKET SUBSCRIBE ----
      send({
        type: "subscribe",
        roomId: room.id,
      });
    };
  }

  function handleCancel() {
    setShowForm(false);
  }

  function handleJobClick() {
    setShowForm(true);
  }

  if (dashboard) {
    return <Dashboard currroom={currroom} />;
  }

  if (rooms?.length === 0) {
    return (
      <div className="bg-black flex min-h-screen">
        <Sidebar />
        <StatsCard />

        <div className="flex flex-col">
          <Header
            customclasses="flex flex-col lg:flex-col gap-12 items-start mb-30 ml-50 mt-20"
            handleJobClick={handleJobClick}
          />

          {showForm ? (
            <JobForm onSubmit={handleJobSubmit} onCancel={handleCancel} />
          ) : (
            <div className="flex ml-130 items-center">
              <h1 className="font-bold text-white text-6xl">No Job Posting yet</h1>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex bg-black">
      <Sidebar />
      <div className="flex flex-col gap-8 ml-70 min-h-screen p-12">
        {rooms.map((room, index) => (
          <RoomCard
            key={index}
            name={room.roomName}
            description={room.description}
            Skills={room.requiredSkills}
            experience={room.requiredExperience}
            handleViewClick={onClickOpenDashboard(room)}
          />
        ))}
      </div>
    </div>
  );
}

export default RoomList;
