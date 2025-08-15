import { AnimatedText } from "@/components/AnimatedText";
import Contact from "@/components/Contact";
import { Cursor } from "@/components/Cursor";
import { HeroSection } from "@/components/HeroSection";
import Projects from "@/components/Projects";
import { Tech } from "@/components/Tech";

export default function Home() {
  return (
    <div>
      <HeroSection/>
      <AnimatedText/>
      <Tech/>
      <Projects/>
      <Contact/>
<div className="hidden md:block">
<Cursor />
</div>
      
    </div>
  );
}
