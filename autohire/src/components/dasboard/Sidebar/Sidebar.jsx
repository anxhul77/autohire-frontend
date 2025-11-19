import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faChartBar,
  faFileAlt,
  faUsers,
  faBriefcase,
  faChartLine,
  faCog,
  faBrain,
} from "@fortawesome/free-solid-svg-icons";

import SidebarItem from "./SidebarItem";
import UserCard from "./UserCard";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar fixed left-0 top-0 h-full w-64 p-6 z-40 bg-black">
      <div className="flex items-center mb-8">
        <div className="w-10 h-10 logo-glow rounded-xl flex items-center justify-center mr-3">
          <FontAwesomeIcon icon={faBrain} className="text-white text-lg" />
        </div>
        <span className="text-xl font-bold gradient-text">AutoHire</span>
      </div>

      <nav className="space-y-2">
     <Link to="/dashboard">   <SidebarItem icon={faChartBar} label="Dashboard" active /></Link>
        <SidebarItem icon={faFileAlt} label="Resumes" badge="12" />
        <SidebarItem icon={faUsers} label="Candidates" />
    <Link to="/rooms"><SidebarItem icon={faBriefcase} label="Job Postings" /> </Link>
        <SidebarItem icon={faChartLine} label="Analytics" />
        <SidebarItem icon={faCog} label="Settings" />
      </nav>

      <div className="absolute bottom-6 left-6 right-6">
        <UserCard />
      </div>
    </div>
  );
}
