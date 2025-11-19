import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

export default function FloatingButton() {
  return (
    <button className="floating-action fixed bottom-6 right-6 bg-purple-600 p-4 rounded-full shadow-lg">
      <FontAwesomeIcon icon={faPlus} className="text-white text-xl" />
    </button>
  );
}
