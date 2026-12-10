import { useEffect } from "react";
import { SiteHeader } from "@/components/home/SiteHeader";
import { About } from "@/components/home/About";
import { Process } from "@/components/home/Process";
import { SiteFooter } from "@/components/home/SiteFooter";
import { WorksShowcase } from "@/components/pop/WorksShowcase";
import { Pricing } from "@/components/pop/Pricing";
import { useHome } from "@/lib/useContent";

// заголовок вкладки и описание для поиска — на текущем языке
function useSeo() {
  const { seo } = useHome();

  useEffect(() => {
    document.title = seo.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", seo.description);
  }, [seo]);
}

export function Catalog() {
  useSeo();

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