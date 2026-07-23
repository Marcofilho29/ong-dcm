import React from 'react';
import { FiSmile, FiActivity, FiShield } from 'react-icons/fi';

export default function Health() {
  const healthServices = [
    {
      icon: <FiSmile />,
      title: 'Atendimento Psicossocial',
      description: 'Apoio psicológico essencial para a recuperação da autoestima e superação de traumas.'
    },
    {
      icon: <FiActivity />,
      title: 'Prevenção e Saúde',
      description: 'Campanhas de prevenção de doenças e orientações sobre saúde integral da mulher.'
    },
    {
      icon: <FiShield />,
      title: 'Planejamento Familiar',
      description: 'Rodas de conversa e orientação especializada sobre direitos reprodutivos e planejamento.'
    }
  ];

  return (
    <section id="health" className="health py-24">
      <div className="container">
        <div className="text-center animate-fade-in">
          <h2 className="section-title">Área da Saúde</h2>
          <p className="section-subtitle">
            Acreditamos que a saúde física e mental é o pilar para o empoderamento feminino. Oferecemos suporte humanizado em diversas frentes.
          </p>
        </div>

        <div className="features-grid mt-8">
          {healthServices.map((service, index) => (
            <div key={index} className={`card feature-card animate-fade-in delay-${(index + 1) * 100}`}>
              <div className="card-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
