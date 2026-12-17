import React from 'react';
import { Award, Compass, HeartHandshake, Mic2, Layers, MessageCircle } from 'lucide-react';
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

      {/* 2. NOSSA METODOLOGIA */}
      <section id="metodologia" className="bg-[#0a1c36] text-white py-20 border-y border-blue-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight text-balance">
              Proposta de Ensino
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-blue-950/70 border border-blue-800/80 space-y-4 hover:border-orange-500/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
                <Mic2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                01. Entendimento e Fala
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Desenvolvimento contínuo no entendimento, compreensão auditiva (listening) e comunicação oral (speaking).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-blue-950/70 border border-blue-800/80 space-y-4 hover:border-red-500/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                02. Empatia e Acolhimento
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Atendimento humanizado que respeita as necessidades, o tempo e as expectativas individuais de cada aluno.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-blue-950/70 border border-blue-800/80 space-y-4 hover:border-blue-400/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-300">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                03. Planejamento & Autonomia
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                O aluno recebe orientação de estudos completa para alcançar a plena autonomia no idioma.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-blue-950/70 border border-blue-800/80 space-y-4 hover:border-amber-400/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                04. Certificações
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Progressão estruturada pelo Quadro Comum Europeu preparando para Cambridge, TOEFL iBT, TOEIC e outras.
              </p>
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
