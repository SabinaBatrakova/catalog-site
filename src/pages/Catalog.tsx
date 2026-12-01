import { SiteHeader } from "@/components/home/SiteHeader";
import { About } from "@/components/home/About";
import { Process } from "@/components/home/Process";
import { SiteFooter } from "@/components/home/SiteFooter";
import { WorksShowcase } from "@/components/pop/WorksShowcase";
import { WorksGrid } from "@/components/pop/WorksGrid";
import { ServiceShowcase } from "@/components/pop/ServiceShowcase";
import { availableServices } from "@/lib/services";
import { SoonServices } from "@/components/pop/SoonServices";

export function Catalog() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <WorksShowcase />

        <WorksGrid />
        {availableServices.map((service) => (
          <ServiceShowcase
            key={service.id}
            service={service}
            button="Хочу витрину"
          />
        ))}
        <SoonServices />
        <About />
        <Process />
      </main>
      <SiteFooter />
    </div>
  );
}
