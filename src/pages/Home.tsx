import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Hero } from "../components/Hero";
import { Lab } from "../components/Lab";
import { Libraries } from "../components/Libraries";
import { Work } from "../components/Work";
import { Writing } from "../components/Writing";
import { useTitle } from "../useTitle";

export function Home() {
  useTitle();
  return (
    <>
    {/* <div className="border-2 w-[480px] aspect-square border-black rounded-full " >
      <div className="border-2 aspect-square border-black m-2 rounded-full" >
        <div className="border-2 aspect-square border-black m-2 rounded-full">

        </div>
      </div>
    </div> */}
     
       <Hero />
      <About />
      <Libraries />
      <Lab />
      <Work />
      <Writing />
      <Contact /> 
    </>
  );
}
