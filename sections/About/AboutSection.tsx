import React from 'react';
import { Theme } from '../../types';

interface AboutSectionProps {
  activeTheme: Theme;
}

const AboutSection: React.FC<AboutSectionProps> = ({ activeTheme: _activeTheme }) => {
  return (
    <section id="about" className="bg-white px-6 py-24">
      <div className="container mx-auto">
        <h2 className="mb-8 text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
          Sobre a loja
        </h2>
        <p className="max-w-3xl text-xl leading-relaxed text-slate-600">
          A Mansão Maromba monta a vitrine da loja de forma simples: produtos com foto, preço claro
          e pedido sem dificuldade para o cliente.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
