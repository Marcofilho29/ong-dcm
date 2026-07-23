import React from 'react';
import { FiInstagram, FiMail, FiMapPin, FiHeart } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="logo-text mb-4">ONG DCM</h3>
            <p className="footer-desc">
              Defesa e Cidadania da Mulher. Atuando desde 2005 na proteção, acolhimento e empoderamento de mulheres em situação de vulnerabilidade.
            </p>
            <div className="social-links mt-4">
              <a href="https://www.instagram.com/ongdcm2005/" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FiInstagram />
              </a>
            </div>
          </div>
          
          <div className="footer-contact">
            <h4 className="footer-title">Contato</h4>
            <ul className="contact-list">
              <li>
                <FiMapPin className="contact-icon" />
                <span>Praia Grande, SP</span>
              </li>
              <li>
                <FiMail className="contact-icon" />
                <span>contato@ongdcm.org.br</span> {/* Exemplo, precisa confirmar com o usuário */}
              </li>
            </ul>
          </div>
          
          <div className="footer-donate">
            <h4 className="footer-title">Faça a Diferença</h4>
            <p className="mb-4">Seu apoio nos ajuda a manter a casa de acolhimento e os projetos sociais vivos.</p>
            <button className="btn btn-primary">
              <FiHeart /> Quero Doar
            </button>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} ONG DCM - Defesa e Cidadania da Mulher. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
