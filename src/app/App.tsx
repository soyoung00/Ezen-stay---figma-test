import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SpecialSpaces from './components/SpecialSpaces';
import PrivateSpa from './components/PrivateSpa';
import Rooms from './components/Rooms';
import TourSpot from './components/TourSpot';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTopButton';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-white min-h-screen w-full overflow-x-hidden">
      <Header isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
      <main>
        <Hero />
        <SpecialSpaces />
        <PrivateSpa />
        <Rooms />
        <TourSpot />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}