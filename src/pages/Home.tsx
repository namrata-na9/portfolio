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
      <Hero />
      <About />
      {/* <Libraries /> */}
      {/* <Lab /> */}
      <Work />
      {/* <Writing /> */}
      <Contact /> 
    </>
  );
}
