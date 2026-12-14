import React, { useState } from 'react';
import { Building2, Video, UserCheck, Users, ChevronDown, ChevronUp } from 'lucide-react';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.094 1.156 1.031 2.141 1.359 2.453 1.516.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.813.859 2.125 1.016.313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
  </svg>
);

export const ModalidadesSection: React.FC = () => {
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});

  const toggleCard = (title: string) => {
    setOpenCards((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const leftColumn = [
    {
      title: 'Aulas Presenciais',
      icon: Building2,
      description: 'Você dinamiza o conhecimento diretamente com o professor ou com a turma',
      detail: 'Na sede em São Carlos • Av. Dr. Carlos Botelho, 2490',
    },
    {
      title: 'Aulas Online ao vivo',
      icon: Video,
      description:
        'Praticidade, o aluno faz aula de onde estiver, apenas acessando o link.\nAula interativa focada no desenvolvimento do aluno.',
      detail: 'Transmissão ao vivo com acompanhamento em tempo real',
    },
  ];

  const rightColumn = [
    {
      title: 'Aulas Particulares',
      icon: UserCheck,
      description:
        'Aulas personalizadas de acordo com a necessidade e tempo do aluno. Um planejamento feito para o aluno alcançar suas metas e objetivos',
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
    const isOpen = !!openCards[item.title];

    return (
      <div
        key={item.title}
        className="rounded-3xl bg-gradient-to-br from-[#0f2c59] via-[#133870] to-[#1e3a8a] text-white border-2 border-[#1e40af] hover:border-slate-300 shadow-lg hover:shadow-xl transition-all overflow-hidden"
      >
        <button
          type="button"
          onClick={() => toggleCard(item.title)}
          aria-expanded={isOpen}
          className="w-full p-6 sm:p-7 flex items-center justify-between gap-4 text-left cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/25 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
              {item.title}
            </h3>
          </div>

          <span className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-slate-100 shrink-0">
            {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {isOpen && (
          <div className="px-6 sm:px-7 pb-7 pt-1 space-y-5 border-t border-white/15">
            <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-medium pt-4 whitespace-pre-line">
              {item.description}
            </p>

            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-slate-200 font-semibold">{item.detail}</span>
              <a
                href={`https://wa.me/5516994065551?text=${encodeURIComponent(
                  `Olá! Conheci a Teaching pelo site e gostaria de informações sobre ${item.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-white hover:text-slate-200 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Consultar horários</span>
              </a>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="modalidades" className="py-16 lg:py-24 bg-slate-100 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f2c59] tracking-tight">
            Modalidades de Ensino
          </h2>
          <p className="text-sm sm:text-base text-[#0f2c59] font-medium leading-relaxed">
            Escolha o formato ideal para sua rotina.
          </p>
        </div>

        {/* 2-column grouped rounded layout from Sketch 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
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
