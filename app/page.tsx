import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { PhotoStrip } from "@/components/photo-strip";
import { Stats } from "@/components/stats";
import { Statement } from "@/components/statement";
import { Process } from "@/components/process";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Services />
      <PhotoStrip />
      <Stats />
      <Statement />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}
