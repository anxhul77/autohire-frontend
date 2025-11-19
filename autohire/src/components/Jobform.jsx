import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBriefcase, faList, faUserTie, faFileAlt, faCheck } from "@fortawesome/free-solid-svg-icons";

export default function JobForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    roomName: "",
    description: "",
    experience: "",
    skills: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form); 
  }


  return (
    <div className="bg-black/90 fixed inset-0 flex items-center justify-center z-50 px-4">
      <div className="bg-gray-900 text-white w-full max-w-lg rounded-2xl shadow-xl p-8 border border-gray-700">
        <h2 className="text-3xl font-bold mb-6">Create New Job</h2>

        <form onSubmit={handleSubmit} className="space-y-5">

      
          <div>
            <label className="block mb-2 font-medium">
              <FontAwesomeIcon icon={faBriefcase} className="mr-2" />
              Job Title
            </label>
            <input
              type="text"
              name="roomName"
              value={form.roomName}
              onChange={handleChange}
              require
              className="w-full p-3 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Frontend Developer"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              <FontAwesomeIcon icon={faFileAlt} className="mr-2" />
              Job Description
            </label>
            <textarea
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              required
              className="w-full p-3 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Describe the job responsibilities..."
            ></textarea>
          </div>

        
          <div>
            <label className="block mb-2 font-medium">
              <FontAwesomeIcon icon={faUserTie} className="mr-2" />
              Required Experience (in years)
            </label>
            <input
              type="number"
              min="0"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              required
              className="w-full p-3 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 2"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              <FontAwesomeIcon icon={faList} className="mr-2" />
              Required Skills (comma separated)
            </label>
            <input
              type="text"
              name="skills"
              value={form.skills}
              onChange={handleChange}
              required
              className="w-full p-3 bg-gray-800 border border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. React, JavaScript, Tailwind, Git"
            />
          </div>

       
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2 rounded-xl bg-gray-700 hover:bg-gray-600 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold transition flex items-center gap-2"
                >
              <FontAwesomeIcon icon={faCheck} />
              Create Job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
