import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import SocialAssistance from './components/SocialAssistance';
import Health from './components/Health';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <SocialAssistance />
        <Health />
      </main>
      <Footer />
    </div>
  );
}

export default App;
