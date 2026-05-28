import { Hero } from "./components/Home/Hero/Hero";
import { Services } from "./components/Home/Services/Services";
import { Story } from "./components/Home/Story/Story";
import { Contact } from "./components/Home/Contact/Contact-temp";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Hero />
      <Story />
      <Services />
      <Contact />
    </main>
  );
}
