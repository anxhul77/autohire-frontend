import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpload, faPlus } from "@fortawesome/free-solid-svg-icons";
import { useDispatch } from "react-redux"; 

export default function Header({ customclasses, handleJobClick, handleFileChange }) {

    return (
        <div className={`${customclasses}`}>
            <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                    Dashboard
                </h1>
                <p className="text-gray-400">
                    Welcome back! Here's what's happening with your AI resume screening.
                </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
                
               
                <label htmlFor="filein" className="cursor-pointer">
                
                    <button 
                        className="btn-success text-white px-6 py-3 rounded-xl font-semibold pointer-events-none" 
                        type="button"
                    >
                        <FontAwesomeIcon icon={faUpload} className="mr-2" />
                        Upload Resumes
                    </button>
                </label>
                
             
                <input 
                    type="file" 
                    multiple 
                    id="filein" 
                    className="hidden" 
                    onChange={handleFileChange} 
                    accept=".pdf,.doc,.docx"
                />
             
                <button 
                    className="btn-primary text-white px-6 py-3 rounded-xl font-semibold" 
                    onClick={handleJobClick}
                    type="button"
                >
                    <FontAwesomeIcon icon={faPlus} className="mr-2" />
                    New Job
                </button>
            </div>
        </div>
    );
}