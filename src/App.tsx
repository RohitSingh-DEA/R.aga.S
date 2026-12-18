import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Chat } from "./components/Chat";
import { Agentic, Contact, Credentials, Experience, Fabric, Footer, LlmPlatform, Outcomes, TechMap } from "./components/Sections";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-cyan focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <LlmPlatform />
        <Agentic />
        <Fabric />
        <Outcomes />
        <Experience />
        <TechMap />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <Chat />
    </>
  );
}
