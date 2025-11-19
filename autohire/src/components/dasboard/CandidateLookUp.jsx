import CandidateSiderbar from "./CandidateSidebar"

function CandidateLookUp(){
return(
    <>
    <div className="flex  bg-black min-h-screen ablsolute">
      <CandidateSiderbar/>
      <div className="ml-30  w-full">
        <div className="flex  w-full gap-8 justify-center items-center h-[120px]  border-b-1 border-slate-500 fixed">
      
        <input type="text" className="bg-white  lg:w-150 h-[50px] rounded-2xl outline-none p-6 " placeholder="Search"/>
         
        <button className="bg-orange-500 shadow-md text-white px-6 py-3 rounded-xl font-semibold" >
          
            Search
        </button>

        </div>
      </div>
    </div>
    </>
)
}
export default CandidateLookUp