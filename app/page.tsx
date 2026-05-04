import { BackToTop } from "@/components/back-to-top";
import { Hero } from "@/components/hero";
import { Project } from "@/components/projects";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Statement } from "@/components/statement";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Statement />
        <Project />
      </main>
      <BackToTop />
      {/* <SiteFooter /> */}

    </div>
  );
}
