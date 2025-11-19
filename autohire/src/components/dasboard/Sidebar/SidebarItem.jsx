import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function SidebarItem({ icon, label, active, badge }) {
  return (
    <div
      className={`flex items-center px-4 py-3 rounded-lg cursor-pointer transition 
        ${active ? "text-white bg-white/10" : "text-gray-300 hover:text-white"}`}
    >
      <FontAwesomeIcon icon={icon} className="mr-3 w-5" />
      <span>{label}</span>

      {badge && (
        <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </div>
  );
}
