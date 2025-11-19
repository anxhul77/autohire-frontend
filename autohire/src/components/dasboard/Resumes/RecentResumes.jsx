import { useEffect, useState } from "react";
import ResumeItem from "./ResumeItem";

// ----- ALWAYS SHOW DUMMY DATA -----
const dummyResumes = [
  {
    docId: "dummy-1",
    fileName: "Rohan_Sharma_Resume.pdf",
    match: 92,
    score: 92,
    uploadedBy: "anshul",
    preview: "Experienced MERN Stack Developer with 3+ years of experience...",
    parsed: {
      name: "Rohan Sharma",
      email: "rohan@gmail.com",
      phone: "9876543210",
      skills: ["React", "Node.js", "MongoDB", "Docker"],
    },
  },
  {
    docId: "dummy-2",
    fileName: "Neha_Singh_CV.pdf",
    match: 85,
    score: 85,
    uploadedBy: "anshul",
    preview: "Frontend developer skilled in React, Redux, and UI engineering...",
    parsed: {
      name: "Neha Singh",
      email: "neha@gmail.com",
      phone: "9123456789",
      skills: ["React", "Redux", "JavaScript", "CSS"],
    },
  },
  {
    docId: "dummy-3",
    fileName: "Arjun_Verma_Profile.pdf",
    match: 78,
    score: 78,
    uploadedBy: "teacher",
    preview: "Java backend developer familiar with Spring Boot, SQL, Hibernate...",
    parsed: {
      name: "Arjun Verma",
      email: "arjun@gmail.com",
      phone: "9000012345",
      skills: ["Java", "Spring Boot", "SQL"],
    },
  },
];

export default function RecentResumes() {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    console.log("📌 Loading dummy resumes...");
    setResumes(dummyResumes);
  }, []);

  return (
    <div className="dashboard-card rounded-2xl p-6 bg-gray-900 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-white">Recent Resumes</h3>
        <span className="text-blue-400 hover:text-blue-300 text-sm cursor-pointer font-medium">
          View All
        </span>
      </div>

      <div className="space-y-4">
        {resumes.map((r) => (
          <ResumeItem
            key={r.docId}
            {...r}
          />
        ))}
      </div>
    </div>
  );
}
