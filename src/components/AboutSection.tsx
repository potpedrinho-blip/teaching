import React from 'react';
import { Compass, HeartHandshake, MessageCircle } from 'lucide-react';
import { SiteSettings } from '../types/database';
import cambridgePrepImg from '../assets/images/cambridge_prep_class_1793382648876.jpg';

interface AboutSectionProps {
  settings: SiteSettings;
}

export const AboutSection: React.FC<AboutSectionProps> = () => {
  return (
    <div className="space-y-24 py-16 lg:py-24">
      {/* 1. SOBRE A TEACHING / NOSSOS DIFERENCIAIS */}
      <section id="sobre" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>

          {/* Nossos Diferenciais - Official Copy */}
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-100 border border-slate-200 space-y-4">
            <h3 className="font-display font-extrabold text-lg text-orange-600 uppercase tracking-wide">
              Nossos diferenciais
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base font-semibold text-[#0f2c59]">
                  Atendimento personalizado de acordo com a necessidade do aluno
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base font-semibold text-[#0f2c59]">
                  Buscamos atender as metas e objetivos dos alunos
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PARCERIA CAMBRIDGE */}
      <section id="cambridge" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#08182f] via-[#0f2c59] to-[#1e3a8a] text-white p-8 sm:p-12 lg:p-16 border-2 border-blue-900 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white text-balance">
                Preparatórios para certificações internacionais
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                A Teaching desenvolve um planejamento a partir do nível de conhecimento do aluno, personalizado para prova de certificação internacional que o aluno pretende alcançar.
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/5516994065551?text=Olá!%20Gostaria%20de%20consultar%20as%20turmas%20para%20certificações%20internacionais%20na%20Teaching."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>Consultar turmas</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-orange-400/30 shadow-2xl">
                <img
                  src={cambridgePrepImg}
                  alt="Estudantes preparando-se para certificações internacionais na Teaching"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
