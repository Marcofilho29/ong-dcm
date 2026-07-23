import React from 'react';
import { FiHeart, FiShield } from 'react-icons/fi';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-background"></div>
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <span className="hero-badge">Desde 2005</span>
          <h1 className="hero-title">
            Protegendo, acolhendo e <span className="highlight">empoderando mulheres</span>
          </h1>
          <p className="hero-description">
            A ONG DCM (Defesa e Cidadania da Mulher) atua em Praia Grande/SP oferecendo assistência social e de saúde para mulheres e famílias em situação de vulnerabilidade.
          </p>
          <div className="hero-actions">
            <a href="#about" className="btn btn-primary">
              <FiShield /> Conheça a ONG
            </a>
            <a href="#contact" className="btn btn-outline">
              <FiHeart /> Como Ajudar
            </a>
          </div>
        </div>
        <div className="hero-image animate-fade-in delay-200">
          <div className="image-wrapper glass">
            {/* Usando um placeholder estiloso, futuramente substituir por uma foto real */}
            <div className="placeholder-image">
              <FiHeart className="placeholder-icon" />
              <span>Juntas Somos Mais Fortes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
