import Hero from "@/components/Hero";
import SkillHub from "@/components/SkillHub";
import InnovationLab from "@/components/InnovationLab";
import StrategicBento from "@/components/StrategicInsights";
import Milestones from "@/components/Milestones";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <div className="flex flex-col gap-0 pb-20 overflow-x-hidden">
      <Hero />

      <div id="skills">
        <ScrollReveal className="w-full" width="100%">
          <SkillHub />
        </ScrollReveal>
      </div>

      <div id="innovation">
        <ScrollReveal className="w-full" width="100%">
          <InnovationLab />
        </ScrollReveal>
      </div>

      <div id="strategy">
        <ScrollReveal className="w-full" width="100%">
          <StrategicBento />
        </ScrollReveal>
      </div>

      <ScrollReveal className="w-full" width="100%">
        <Milestones />
      </ScrollReveal>
    </div>
  );
}
