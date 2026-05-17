import dynamic from "next/dynamic";

import { Hero } from "@/components/sections/hero";
import { SectionSkeleton } from "@/components/ui/section-skeleton";

const LiveIntelligenceTerminal = dynamic(
  () =>
    import("@/components/sections/live-intelligence-terminal").then(
      (m) => m.LiveIntelligenceTerminal
    ),
  { loading: () => <SectionSkeleton /> }
);

const SkillsConstellation = dynamic(
  () =>
    import("@/components/sections/skills-constellation").then(
      (m) => m.SkillsConstellation
    ),
  { loading: () => <SectionSkeleton /> }
);

const ProjectsShowcase = dynamic(
  () =>
    import("@/components/sections/projects-showcase").then(
      (m) => m.ProjectsShowcase
    ),
  { loading: () => <SectionSkeleton /> }
);

const HackathonsSection = dynamic(
  () =>
    import("@/components/sections/hackathons-section").then(
      (m) => m.HackathonsSection
    ),
  { loading: () => <SectionSkeleton /> }
);

const EducationSection = dynamic(
  () =>
    import("@/components/sections/education-section").then(
      (m) => m.EducationSection
    ),
  { loading: () => <SectionSkeleton /> }
);

const ResearchHub = dynamic(
  () => import("@/components/sections/research-hub").then((m) => m.ResearchHub),
  { loading: () => <SectionSkeleton /> }
);

const ContactBand = dynamic(
  () =>
    import("@/components/sections/contact-band").then((m) => m.ContactBand),
  { loading: () => <SectionSkeleton /> }
);

const NextInStudiosSection = dynamic(
  () =>
    import("@/components/sections/nextin-studios-section").then(
      (m) => m.NextInStudiosSection
    ),
  { loading: () => <SectionSkeleton /> }
);

export default function HomePage() {
  return (
    <main id="main" className="relative" tabIndex={-1}>
      <Hero />
      <LiveIntelligenceTerminal />
      <SkillsConstellation />
      <ProjectsShowcase />
      <HackathonsSection />
      <EducationSection />
      <ResearchHub />
      <ContactBand />
      <NextInStudiosSection />
    </main>
  );
}
