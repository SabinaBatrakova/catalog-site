import { SiteHeader } from "@/components/home/SiteHeader";
import { About } from "@/components/home/About";
import { Process } from "@/components/home/Process";
import { SiteFooter } from "@/components/home/SiteFooter";
import { WorksShowcase } from "@/components/pop/WorksShowcase";
import { Pricing } from "@/components/pop/Pricing";
import { useHome } from "@/lib/useContent";
import { useSeo } from "@/lib/useSeo";

export function Catalog() {
  const { seo } = useHome();

  // заголовок вкладки и описание для поиска — на языке страницы
  useSeo({ title: seo.title, description: seo.description, path: "/" });

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>
        <WorksShowcase />
        <Pricing />

        <Process />
        <About />
      </main>
      <SiteFooter />
    </div>
  );
}