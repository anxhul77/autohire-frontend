import { faBrain, faChartBar, faCog, faFileAlt, faHome } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import SidebarItem from "./Sidebar/SidebarItem"
import UserCard from "./Sidebar/UserCard"
import { Link } from "react-router-dom"

function CandidateSiderbar(){
return(
    <>
     <div className="sidebar fixed left-0 top-0 h-full w-64 p-6 z-40 bg-black">
      <div className="flex items-center mb-8">
        <div className="w-10 h-10 logo-glow rounded-xl flex items-center justify-center mr-3">
          <FontAwesomeIcon icon={faBrain} className="text-white text-lg" />
        </div>
        <span className="text-xl font-bold gradient-text">AutoHire</span>
      </div>

      <nav className="space-y-2">
       <SidebarItem icon={faChartBar} label="Recents" active />
        <SidebarItem icon={faFileAlt} label="Resumes" badge="12" />
        <Link to="/"> <SidebarItem icon={faHome} label="Home" /></Link>
        <SidebarItem icon={faCog} label="Settings" />
      </nav>

      <div className="absolute bottom-6 left-6 right-6">
        <UserCard />
      </div>
    </div>
    </>
)
}
export default CandidateSiderbar