import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFileAlt,
  faUsers,
  faBullseye,
  faClock,
} from "@fortawesome/free-solid-svg-icons";

import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";
import StatsCard from "../Stats/StatsCard";
import ProcessingAnalyticsChart from "../Charts/ProcessingAnalytics";
import SkillsDistribution from "../Charts/SkillsDistribution";
import RecentResumes from "../Resumes/RecentResumes";
import QuickActions from "../Actions/QuickActions";
import Notifications from "../Notifications/Notifications";
import FloatingButton from "../FloatingButton";

import { useDispatch, useSelector } from "react-redux";
import JobForm from "../../Jobform";
import { useEffect, useState } from "react";
import {
  createRoom,
  uploadResumeFile,
  getRoomsByManager,
} from "../../../store/actions";

import { connectWebSocket, subscribe, unsubscribe, send } from "../../network/websocket";

export default function Dashboard({ currroom }) {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { rooms } = useSelector((state) => state.room);

  const managerId = user?.manager?.id;

  const [selectedRoom, setSelectedRoom] = useState(currroom);
  const [showForm, setShowForm] = useState(false);
  const [rankings, setRankings] = useState([]); // realtime ranking list

  // connect socket once when dashboard mounts
  useEffect(() => {
    connectWebSocket();
  }, []);

  // subscribe to room events (resume_processed / resume_ranked)
  useEffect(() => {
    if (!selectedRoom?.id) return;

    // subscribe on server-side so server knows to push to this ws connection
    send({ type: "subscribe", roomId: selectedRoom.id });

    const handler = (msg) => {
      if (!msg) return;

      // new processed resume -> refresh rooms or handle UI
      if (msg.type === "resume_processed" && msg.roomId === selectedRoom.id) {
        // Option 1: Fetch updated room / candidate lists
        dispatch(getRoomsByManager(managerId));
        // Option 2: optionally include parsed details into UI — RecentResumes also subscribes
      }

      // ranking update — keep local ranking state
      if (msg.type === "resume_ranked" && msg.roomId === selectedRoom.id) {
        setRankings((prev) => {
          const copy = [...prev];
          const found = copy.find((r) => r.docId === msg.docId);
          if (found) {
            found.score = msg.score;
            found.preview = msg.preview ?? found.preview;
            found.fileName = msg.fileName ?? found.fileName;
            found.uploadedBy = msg.uploadedBy ?? found.uploadedBy;
          } else {
            copy.push({
              docId: msg.docId,
              fileName: msg.fileName ?? msg.docId,
              score: msg.score,
              preview: msg.preview ?? "",
              uploadedBy: msg.uploadedBy ?? "unknown",
            });
          }
          copy.sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
          return copy;
        });
      }
    };

    subscribe(handler);

    return () => {
      unsubscribe(handler);
      send({ type: "unsubscribe", roomId: selectedRoom.id });
    };
  }, [selectedRoom?.id]);

  useEffect(() => {
    if (!currroom && rooms?.length > 0) {
      setSelectedRoom(rooms[0]);
    }
  }, [rooms]);

  function handleJobSubmit(data) {
    if (!managerId) return;
    const formatted = {
      roomName: data.roomName,
      description: data.description,
      requiredExperience: Number(data.experience),
      requiredSkills: data.skills ? data.skills.split(",").map((s) => s.trim()) : [],
      managerId,
      location: data.location || "",
    };
    dispatch(createRoom(formatted));
    setShowForm(false);
  }

  function handleCancel() {
    setShowForm(false);
  }

  function handleJobClick() {
    setShowForm(true);
  }

  function handleUplaodResume(e) {
    const files = Array.from(e.target.files);
    if (!selectedRoom) return;
    files.forEach((file) => {
      dispatch(
        uploadResumeFile({
          file,
          roomId: Number(selectedRoom.id),
          managerId,
          uploadedBy: user?.username || user?.name || "unknown",
        })
      );
    });
    e.target.value = "";
  }

  if (!managerId) {
    return <div className="p-6 text-white">Loading Manager Data...</div>;
  }

  return (
    <div className="flex bg-black text-white min-h-screen">
      <Sidebar />

      <div className="main-content ml-64 p-6 flex-1">
        <Header
          customclasses="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8"
          handleJobClick={handleJobClick}
          handleFileChange={handleUplaodResume}
        />

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            icon={<FontAwesomeIcon icon={faFileAlt} className="text-white text-xl" />}
            gradient="bg-gradient-to-r from-blue-500 to-purple-600"
            percent="+12%"
            value="1,247"
            label={`Resumes Processed for: ${selectedRoom?.roomName || "No Room"}`}
            bar="75%"
          />

          <StatsCard
            icon={<FontAwesomeIcon icon={faUsers} className="text-white text-xl" />}
            gradient="bg-gradient-to-r from-green-500 to-teal-600"
            percent="+8%"
            value="342"
            label="Qualified Candidates"
            bar="60%"
          />

          <StatsCard
            icon={<FontAwesomeIcon icon={faBullseye} className="text-white text-xl" />}
            gradient="bg-gradient-to-r from-purple-500 to-pink-600"
            percent="+5%"
            value="94.2%"
            label="Match Accuracy"
            bar="94%"
          />

          <StatsCard
            icon={<FontAwesomeIcon icon={faClock} className="text-white text-xl" />}
            gradient="bg-gradient-to-r from-orange-500 to-red-600"
            percent="+15%"
            value="2.3s"
            label="Avg Processing Time"
            bar="85%"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ProcessingAnalyticsChart />
          <SkillsDistribution />
        </div>

        {/* Resumes + Notifications */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentResumes roomId={selectedRoom?.id} rankings={rankings} />
          </div>

          <div className="space-y-6">
            <QuickActions />
            <Notifications />
          </div>
        </div>
      </div>

      <FloatingButton />
      {showForm && <JobForm onSubmit={handleJobSubmit} onCancel={handleCancel} />}
    </div>
  );
}
