import { useDispatch, useSelector } from "react-redux";

export default function UserCard() {
  const {username} =useSelector(state=>state.auth.user)
  const dispatch=useDispatch();
       function handlelogout(){
         dispatch(logoutUser())
       }
  return (
    <div className="dashboard-card rounded-xl p-4">
      <div className="flex items-center mb-3">
        <img
          className="h-10 w-10 rounded-full border-2 border-purple-500"
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"
          alt="User"
        />
        <div className="ml-3">
          <p className="text-white font-semibold text-sm">{username}</p>
          <p className="text-gray-400 text-xs"> Manager</p>
        </div>
      </div>

      <button className="w-full btn-secondary text-white px-3 py-2 rounded-lg text-sm font-semibold"onClick={handlelogout}>
        Logout
      </button>
    </div>
  );
}
