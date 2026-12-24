import React, { useState } from 'react';
import careerData from './data/career-data.json';
import { LanguageProvider } from './i18n/LanguageContext';
import { AudioProvider } from './context/AudioContext';
import IntroGate from './components/IntroGate';
import ChapterNav from './components/ChapterNav';
import HeroChapter from './components/HeroChapter';
import CareerNumbersChapter from './components/CareerNumbersChapter';
import HallOfFameChapter from './components/HallOfFameChapter';
import AramGodChapter from './components/AramGodChapter';
import SquadChapter from './components/SquadChapter';
import EsportsChapter from './components/EsportsChapter';
import FinalHighlightChapter from './components/FinalHighlightChapter';
import UninstallReceiptChapter from './components/UninstallReceiptChapter';

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <LanguageProvider>
      <AudioProvider>
        <IntroGate open={!entered} data={careerData} onEnter={() => setEntered(true)} />
        <main className="relative bg-rift-950 text-hextech-bright selection:bg-hextech-gold/30">
          <ChapterNav />
          <HeroChapter data={careerData} />
          <CareerNumbersChapter data={careerData} />
          <HallOfFameChapter data={careerData} />
          <AramGodChapter data={careerData} />
          <SquadChapter data={careerData} />
          <EsportsChapter />
          <FinalHighlightChapter data={careerData} />
          <UninstallReceiptChapter data={careerData} />
        </main>
      </AudioProvider>
    </LanguageProvider>
  );
}
