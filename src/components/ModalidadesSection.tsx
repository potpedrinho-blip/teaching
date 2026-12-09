import React from 'react';
import { Building2, Video, UserCheck, Users, MessageCircle } from 'lucide-react';

export const ModalidadesSection: React.FC = () => {
  const leftColumn = [
    {
      title: 'Aulas Presenciais',
      icon: Building2,
      description: 'Você dinamiza o conhecimento diretamente com o professor ou com a turma.',
      detail: 'Na sede em São Carlos • Av. Dr. Carlos Botelho, 2490',
    },
    {
      title: 'Aulas Online ao vivo',
      icon: Video,
      description:
        'Praticidade, o aluno faz aula de onde estiver, apenas acessando o link. Aula interativa focada no desenvolvimento do aluno.',
      detail: 'Transmissão ao vivo com acompanhamento em tempo real',
    },
  ];

  const rightColumn = [
    {
      title: 'Aulas Particulares',
      icon: UserCheck,
      description:
        'Aulas personalizadas de acordo com a necessidade e tempo do aluno. Um planejamento feito para o aluno alcançar suas metas e objetivos.',
      detail: 'Ritmo individual e horários sob medida',
    },
    {
      title: 'Aulas em grupos',
      icon: Users,
      description:
        'Interação dinâmica com a turma, estimulando a prática ativa do listening e speaking em ambiente acolhedor.',
      detail: 'Aprendizado colaborativo e comunicativo',
    },
  ];

  const renderCard = (item: {
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    description: string;
    detail: string;
  }) => {
    const Icon = item.icon;
    return (
      <div
        key={item.title}
        className="flex-1 rounded-3xl bg-gradient-to-br from-[#0f2c59] via-[#133870] to-[#1e3a8a] text-white p-7 sm:p-8 border-2 border-[#1e40af] shadow-lg hover:shadow-2xl hover:border-orange-400 transition-all flex flex-col justify-between space-y-5"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display font-extrabold text-2xl text-white tracking-tight">
              {item.title}
            </h3>
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-orange-400/40 flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6 text-orange-400" />
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-medium">
            {item.description}
          </p>
        </div>

        <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-orange-300 font-semibold">{item.detail}</span>
          <a
            href={`https://wa.me/5516994065551?text=${encodeURIComponent(
              `Olá! Conheci a Teaching pelo site e gostaria de informações sobre ${item.title}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-bold text-white hover:text-orange-300 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Consultar horários</span>
          </a>
        </div>
      </div>
    );
  };

  return (
    <section id="modalidades" className="py-16 lg:py-24 bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-orange-600">
            Como Você Prefere Estudar
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f2c59] tracking-tight">
            Modalidades de Ensino
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Escolha o formato ideal para sua rotina, com a mesma atenção e qualidade Teaching.
          </p>
        </div>

        {/* Faithful 2-column grouped rounded layout from Sketch 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Outer Group 1: Aulas Presenciais + Aulas Online ao vivo */}
          <div className="p-4 sm:p-5 rounded-[2rem] border-2 border-[#0f2c59]/25 bg-white/60 shadow-sm flex flex-col gap-5">
            {leftColumn.map(renderCard)}
          </div>

          {/* Outer Group 2: Aulas Particulares + Aulas em grupos */}
          <div className="p-4 sm:p-5 rounded-[2rem] border-2 border-[#0f2c59]/25 bg-white/60 shadow-sm flex flex-col gap-5">
            {rightColumn.map(renderCard)}
          </div>
        </div>
      </div>
    </section>
  );
};
