import CtaSection from "./CtaSection"
import Features from "./features"

import Herosection from "./Herosection"

import Pricing from "./Pricing"
import Stats from "./Stats"
import Testmonials from "./Testmonials"

function Home(){
  return (
    <div className="bg-black text-white overflow-x-hidden  ">
     
       <Herosection/>
       <Stats/>
       <Features/>
       <Testmonials/>
       <Pricing/>
       <CtaSection/>
  
    </div>
  )
}
export default Home