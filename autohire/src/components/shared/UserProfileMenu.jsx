import { useState, useRef, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";

export default function UserProfileMenu({ user, onLogout, onProfile }) {
    const [open, setOpen] = useState(false);
    const [locked, setLocked] = useState(false);
    const menuRef = useRef(null);

   
    const handleClick = () => {
        if (!locked) {
            setLocked(true);
            setOpen(true);
        } else {
            setLocked(false);
            setOpen(false);
        }
    };

    
    const handleMouseEnter = () => {
        if (!locked) setOpen(true);
    };

  
    const handleMouseLeave = () => {
        if (!locked) setOpen(false);
    };


    useEffect(() => {
        const handleOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setOpen(false);
                setLocked(false);
            }
        };
        document.addEventListener("mousedown", handleOutside);
        return () => document.removeEventListener("mousedown", handleOutside);
    }, []);

    return (
        <div
            className="relative inline-block"
            ref={menuRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div
                onClick={handleClick}
                className="cursor-pointer flex items-center justify-center"
            >
                {user?.image ? (
                    <img
                        src={user.image}
                        alt="profile"
                        className="w-10 h-10 rounded-full border"
                    />
                ) : (
                    <FaUserCircle className="text-4xl text-gray-200" />
                )}
            </div>

       
            {open && (
                <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 z-50 border border-gray-200">
                    <div className="px-4 py-2 text-gray-700 font-semibold border-b">
                        {user?.username || "User"}
                    </div>

                    <button
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                        onClick={() => {
                            onProfile();
                            setOpen(false);
                            setLocked(false);
                        }}
                    >
                        Profile
                    </button>

                    <button
                        className="w-full text-left px-4 py-2 stat-card hover:bg-gray-100"
                        onClick={() => {
                            onLogout();
                            setOpen(false);
                            setLocked(false);
                        }}
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}

