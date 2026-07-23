import React from 'react';
import { FiTarget, FiUsers, FiAward } from 'react-icons/fi';
import './About.css';

export default function About() {
  const features = [
    {
      icon: <FiTarget />,
      title: 'Nossa Missão',
      description: 'Acolher, proteger e garantir os direitos de mulheres e suas famílias em situação de vulnerabilidade.',
    },
    {
      icon: <FiUsers />,
      title: 'Trabalho em Rede',
      description: 'Atuação conjunta com CREAS, CRAS, Conselhos Tutelares e Secretarias de Saúde e Educação.',
    },
    {
      icon: <FiAward />,
      title: 'Utilidade Pública',
      description: 'Reconhecida oficialmente pelos conselhos municipais por seu impacto social em Praia Grande.',
    },
  ];

  return (
    <section id="about" className="about py-24">
      <div className="container">
        <div className="text-center animate-fade-in">
          <h2 className="section-title">Sobre Nós</h2>
          <p className="section-subtitle">
            A Defesa e Cidadania da Mulher (DCM) foi fundada em 2005 com um propósito claro: ser um porto seguro para quem mais precisa.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className={`card feature-card animate-fade-in delay-${(index + 1) * 100}`}>
              <div className="card-icon">
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
