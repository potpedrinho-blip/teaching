import React, { useState } from 'react';
import { Sparkles, Globe2, Briefcase, Plane, MessageSquare, Smile, GraduationCap, ChevronDown, ChevronUp } from 'lucide-react';
import { SiteSettings } from '../types/database';
import heroSchoolImg from '../assets/images/hero_teaching_school_1793382647995.jpg';

interface HeroProps {
  settings: SiteSettings;
  onExploreCourses: () => void;
}

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.094 1.156 1.031 2.141 1.359 2.453 1.516.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.813.859 2.125 1.016.313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
  </svg>
);

export const Hero: React.FC<HeroProps> = ({ settings }) => {
  const [openBoxes, setOpenBoxes] = useState<Record<string, boolean>>({});

  const toggleBox = (title: string) => {
    setOpenBoxes((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const programBoxes = [
    {
      title: 'Kids',
      icon: Smile,
      text: 'Trabalhamos com aulas dinâmicas, interativas e lúdicas.\nO aluno evolui a cada etapa no entendimento, compreensão e fala.',
      squareColor: 'bg-orange-500 text-white border-orange-400/50',
    },
    {
      title: 'Teens',
      icon: Sparkles,
      text: 'O aluno desenvolve a cada etapa na fala, na audição, na leitura e na escrita no correto processo do alcance da fluência.',
      squareColor: 'bg-blue-500 text-white border-blue-400/50',
    },
    {
      title: 'Adults',
      icon: GraduationCap,
      text: 'Trabalhamos de forma personalizada, elaborando um planejamento de estudos para o alcance do objetivo acadêmico e/ou profissional do aluno, para todos os níveis de conhecimento.',
      squareColor: 'bg-red-600 text-white border-red-400/50',
    },
    {
      title: 'Business',
      icon: Briefcase,
      text: 'Preparamos o adulto para o alcance de suas metas e objetivos. Planejamos a aula de acordo com a necessidade do aluno.',
      squareColor: 'bg-orange-500 text-white border-orange-400/50',
    },
    {
      title: 'Intercâmbio',
      icon: Plane,
      text: 'O aluno é preparado para estudo, trabalho e/ou turismo para o nível de conhecimento pretendido e cultura para onde viajará.',
      squareColor: 'bg-blue-500 text-white border-blue-400/50',
    },
    {
      title: 'Conversação',
      icon: MessageSquare,
      text: 'Aulas focadas no listening e speaking.\nTodas as aulas da Teaching são focadas no entendimento, no ouvir e no falar. Para aulas focadas somente na conversação, orientamos para alunos a partir do intermediário.',
      squareColor: 'bg-red-600 text-white border-red-400/50',
    },
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-slate-100 text-[#0f2c59] pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-slate-200"
    >
      {/* Background photograph related to the school blended over light gray */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src={heroSchoolImg}
          alt="Escola Teaching American and British English em São Carlos"
          className="w-full h-full object-cover object-center opacity-10"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-slate-100/85" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center space-y-10">
        {/* Centered Official Teaching Logo Header */}
        <div className="text-center flex flex-col items-center space-y-5 max-w-3xl mx-auto">
          <h1 className="sr-only">
            {settings.school_name || 'Teaching'} — American and British English
          </h1>

          <div className="w-full flex justify-center overflow-hidden">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-17_at_19.57.00__1__6fd174cb.jpeg"
              alt="Teaching — American and British English"
              className="w-[320px] sm:w-[440px] md:w-[500px] max-w-full h-auto object-contain mix-blend-multiply -mt-[6%] -mb-[10%] select-none"
            />
          </div>

          {/* Centered Dark-Blue Pill with White Text: Inglês para todas as idades • Presencial e online */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-6 py-2.5 rounded-full bg-[#0f2c59] border border-blue-900 text-xs sm:text-sm font-semibold text-white shadow-md text-center">
            <Globe2 className="w-4 h-4 text-orange-400 shrink-0" />
            <span>Inglês para todas as idades</span>
            <span className="text-orange-400 font-bold">•</span>
            <span>Presencial e online</span>
          </div>
        </div>

        {/* 6 Collapsible Dark-Blue Boxes Grid: Kids, Teens, Adults, Business, Intercâmbio, Conversação */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-start">
          {programBoxes.map((box) => {
            const Icon = box.icon;
            const isOpen = !!openBoxes[box.title];

            return (
              <div
                key={box.title}
                className="rounded-3xl bg-gradient-to-br from-[#0f2c59] via-[#133870] to-[#1e3a8a] text-white border-2 border-[#1e40af] hover:border-orange-400 shadow-lg hover:shadow-xl transition-all overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleBox(box.title)}
                  aria-expanded={isOpen}
                  className="w-full p-5 sm:p-6 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <span className={`w-10 h-10 rounded-xl border ${box.squareColor} flex items-center justify-center shrink-0 shadow-xs`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white">
                      {box.title}
                    </h2>
                  </div>

                  <span className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-orange-300 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 space-y-4 border-t border-white/15">
                    <p className="text-sm text-slate-100 leading-relaxed font-medium pt-3 whitespace-pre-line">
                      {box.text}
                    </p>

                    <div>
                      <a
                        href={`https://wa.me/5516994065551?text=${encodeURIComponent(
                          `Olá! Conheci a Teaching pelo site e gostaria de saber mais sobre o programa ${box.title}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>Saiba mais no WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
