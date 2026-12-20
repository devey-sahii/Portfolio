import { useState } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { CursorRing } from './components/CursorRing';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LoadingScreen } from './components/LoadingScreen';
import { Projects } from './components/Projects';
import { ChatbotTrigger } from './components/chatbot';
import { SmoothScrollProvider } from './context/SmoothScrollContext';

export function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <SmoothScrollProvider>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <CursorRing />
      <div className="fixed bottom-[max(1rem,var(--safe-bottom))] right-[max(1rem,var(--safe-right))] sm:bottom-7 sm:right-7 z-50">
        <ChatbotTrigger />
      </div>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pt-[68px] md:pt-[76px]">
          <Hero />
          <About />
          <Achievements />
          <Experience />
          <Expertise />
          <div className="relative">
            <Projects />
            <Footer />
          </div>
        </main>
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
