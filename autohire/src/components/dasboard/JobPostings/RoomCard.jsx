import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import SkillsDistribution from "../Charts/SkillsDistribution"
import Sidebar from "../Sidebar/Sidebar"
import { faEye, faXmark, } from "@fortawesome/free-solid-svg-icons"
import { Link } from "react-router-dom"

function RoomCard({name,description,Skills,experience,handleViewClick}){
    
    function handleOnClick(){
     
    }
  return(
    <>
    
   
        <div className="dashboard-card rounded-2xl p-6  w-[950px]">
      <div className="flex flex-col  gap-6 mb-6 text-white" >
        <h1 className="text-4xl font-bold text-white">{name}</h1>
        <div className="flex flex-col gap-2"><h1 className="font-bold text-xl">Description</h1> <p>{description}</p></div>
        
         <div className="flex flex-col gap-2">
          <h1 className="font-bold text-xl">Skills</h1>
          <div >
        { Skills?.map((skill,index)=>{return  <p key={index}>{skill+" ,"}</p>})}
        </div>
        </div>
       <div className="flex flex-col gap-2"><h1 className="font-bold text-xl">Experience</h1> <p>{experience}</p></div>
          <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
      <button className=" bg-green-500  shadow-md  text-white px-6 py-3 rounded-xl font-semibold" onClick={handleViewClick}>
          <FontAwesomeIcon icon={faEye} className="mr-2" />
          View
        </button> 

        <button className="bg-red-500 shadow-md text-white px-6 py-3 rounded-xl font-semibold" onClick={handleOnClick}>
          <FontAwesomeIcon icon={faXmark}  className="mr-2"  />
            Close
        </button>
      </div>
      </div>
       
              </div>
  
    
    </>
  )
}
export default RoomCard