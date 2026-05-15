import dynamic from "next/dynamic";

import { Hero } from "@/components/sections/hero";
import { SectionSkeleton } from "@/components/ui/section-skeleton";

const BentoGrid = dynamic(
  () => import("@/components/sections/bento-grid").then((m) => m.BentoGrid),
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

const ResearchHub = dynamic(
  () => import("@/components/sections/research-hub").then((m) => m.ResearchHub),
  { loading: () => <SectionSkeleton /> }
);

const ContactBand = dynamic(
  () =>
    import("@/components/sections/contact-band").then((m) => m.ContactBand),
  { loading: () => <SectionSkeleton /> }
);

export default function HomePage() {
  return (
    <main id="main" className="relative" tabIndex={-1}>
      <Hero />
      <BentoGrid />
      <ProjectsShowcase />
      <HackathonsSection />
      <ResearchHub />
      <ContactBand />
    </main>
  );
}
