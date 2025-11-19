import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpload, faPlus, faDownload } from "@fortawesome/free-solid-svg-icons";

export default function QuickActions() {
  return (
    <div className="dashboard-card rounded-2xl p-6">
      <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>

      <div className="space-y-3">
        <button className="w-full btn-primary text-white px-4 py-3 rounded-xl font-semibold flex items-center">
          <FontAwesomeIcon icon={faUpload} className="mr-3" />
          Upload New Batch
        </button>

        <button className="w-full btn-success text-white px-4 py-3 rounded-xl font-semibold flex items-center">
          <FontAwesomeIcon icon={faPlus} className="mr-3" />
          Create Job Posting
        </button>

        <button className="w-full btn-secondary text-white px-4 py-3 rounded-xl font-semibold flex items-center">
          <FontAwesomeIcon icon={faDownload} className="mr-3" />
          Export Results
        </button>
      </div>
    </div>
  );
}
