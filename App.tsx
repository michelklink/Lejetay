import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ApartmentDetails from './components/ApartmentDetails';
import Gallery from './components/Gallery';
import Calendar from './components/Calendar';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ApartmentDetails />
        <Gallery />
        <Calendar />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
