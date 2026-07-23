import React from 'react';
import { FiHome, FiHeart, FiBookOpen } from 'react-icons/fi';
import './SocialAssistance.css';

export default function SocialAssistance() {
  return (
    <section id="social" className="social py-24">
      <div className="container">
        <div className="social-grid">
          <div className="social-image animate-fade-in">
            <div className="image-wrapper glass">
              <div className="placeholder-image alt-color">
                <FiHome className="placeholder-icon" />
                <span>Acolhimento Seguro</span>
              </div>
            </div>
          </div>
          <div className="social-content animate-fade-in delay-200">
            <h2 className="section-title">Assistência Social</h2>
            <p className="social-description">
              Nosso trabalho de assistência social é focado na proteção integral das mulheres vítimas de violência e no amparo às suas famílias.
            </p>
            
            <ul className="service-list">
              <li className="service-item">
                <div className="service-icon"><FiHeart /></div>
                <div className="service-text">
                  <h4>Acolhimento Emergencial</h4>
                  <p>Suporte imediato para mulheres, adolescentes, gestantes e idosas em situação de risco.</p>
                </div>
              </li>
              <li className="service-item">
                <div className="service-icon"><FiBookOpen /></div>
                <div className="service-text">
                  <h4>Cursos Profissionalizantes</h4>
                  <p>Promoção da autonomia financeira através da educação e capacitação profissional.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
