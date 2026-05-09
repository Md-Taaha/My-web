import Hero from "@/components/Hero";
import SkillHub from "@/components/SkillHub";
import InnovationLab from "@/components/InnovationLab";
import StrategicBento from "@/components/StrategicInsights";
import Milestones from "@/components/Milestones";
import ScrollReveal from "@/components/ScrollReveal";
import Contact from "@/components/Contact";
import WhyMe from "@/components/WhyMe";

export default function Home() {
  return (
    <div className="flex flex-col gap-0 overflow-x-hidden">
      <Hero />

      <div id="skills">
        <ScrollReveal className="w-full" width="100%">
          <SkillHub />
        </ScrollReveal>
      </div>

      <div id="projects">
        <ScrollReveal className="w-full" width="100%">
          <InnovationLab />
        </ScrollReveal>
      </div>

      <ScrollReveal className="w-full" width="100%">
        <WhyMe />
      </ScrollReveal>

      <div id="strategy">
        <ScrollReveal className="w-full" width="100%">
          <StrategicBento />
        </ScrollReveal>
      </div>

      <div id="milestones">
        <ScrollReveal className="w-full" width="100%">
          <Milestones />
        </ScrollReveal>
      </div>

      <ScrollReveal className="w-full" width="100%">
        <Contact />
      </ScrollReveal>
    </div>
  );
}
