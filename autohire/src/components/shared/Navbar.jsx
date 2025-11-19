
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBrain } from "@fortawesome/free-solid-svg-icons";
import Dashboard from "../dasboard/pages/Dashboard";
import { useDispatch, useSelector } from "react-redux";
import UserProfileMenu from "./UserProfileMenu";
import { logoutUser } from "../../store/actions";
import CandidateLookUp from "../dasboard/CandidateLookUp";

function Navbar() {
   const dispatch=useDispatch();
  const path = useLocation().pathname;
  console.log(path);
   const {user}=useSelector(state=>state.auth)
   console.log(user)
     const location=useLocation()
     function handlelogout(){
       dispatch(logoutUser())
     }
  if(path == "/dashboard" || path=="/rooms"  || path=="/searchbar") return null
  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <div className="flex items-center">
              <div className="flex items-center">
                <div className="w-10 h-10 logo-glow rounded-xl flex items-center justify-center mr-3">
                  <FontAwesomeIcon icon={faBrain} className="text-white text-lg" />
                </div>
                <span className="text-xl sm:text-2xl font-bold gradient-text bbh-sans-hegarty-regular">AutoHire</span>
              </div>
              <div className="hidden md:block ml-10">
                <ul className="flex items-baseline space-x-6">
                  <li
                    href="#features"
                    className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Features
                  </li>
                  <li
                    href="#pricing"
                    className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Pricing
                  </li>
                  <li
                    href="#testimonials"
                    className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Reviews
                  </li>
                  <li
                    href="#contact"
                    className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                    Contact
                  </li>
               { user?.role=="MANAGER" ?<Link to="/rooms"><li
                    href="#contact"
                    className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                  >
                     Job Posings
                  </li></Link> : <Link to="/searchbar"><li  className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Job posting</li> </Link> }
                </ul>
              </div>
            </div>
            <ul className="flex items-center space-x-4">
        {user?.id ? <UserProfileMenu user={user} onLogout={handlelogout}/> : <><Link to="/login" state={{background:location}}><li
                href="#"
                className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Login
              </li></Link>   
              <li
                href="#"
                className="btn-secondary text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg text-sm font-semibold"
              >
                Start Free Trial
              </li> </>}
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
