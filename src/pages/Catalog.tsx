import { SiteHeader } from "@/components/home/SiteHeader";
import { About } from "@/components/home/About";
import { Process } from "@/components/home/Process";
import { SiteFooter } from "@/components/home/SiteFooter";
import { WorksShowcase } from "@/components/pop/WorksShowcase";
import { WorksGrid } from "@/components/pop/WorksGrid";
import { ServiceShowcase } from "@/components/pop/ServiceShowcase";

export function Catalog() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <WorksShowcase />
        <WorksGrid />
        <ServiceShowcase />

        <Process />
        <About />
      </main>
      <SiteFooter />
    </div>
  );
}
