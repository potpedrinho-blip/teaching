import React from 'react';
import { Instagram, MessageCircle, MapPin, Sparkles, Globe2, Briefcase, Plane, MessageSquare, Smile, GraduationCap } from 'lucide-react';
import { SiteSettings } from '../types/database';

interface HeroProps {
  settings: SiteSettings;
  onExploreCourses: () => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onExploreCourses }) => {
  const programBoxes = [
    {
      title: 'Kids',
      icon: Smile,
      text: 'Trabalhamos com aulas dinâmicas, interativas e lúdicas. O aluno evolui a cada etapa no entendimento, compreensão e fala.',
      accent: 'border-orange-400/70 hover:border-orange-500',
      badge: 'bg-orange-500 text-white',
    },
    {
      title: 'Teens',
      icon: Sparkles,
      text: 'O aluno desenvolve a cada etapa na fala, na audição, na leitura e na escrita no correto processo do alcance da fluência.',
      accent: 'border-blue-500/50 hover:border-[#0f2c59]',
      badge: 'bg-[#0f2c59] text-white',
    },
    {
      title: 'Adults',
      icon: GraduationCap,
      text: 'Trabalhamos de forma personalizada, elaborando um planejamento de estudos para o alcance do objetivo acadêmico e/ou profissional do aluno, para todos os níveis de conhecimento.',
      accent: 'border-red-400/70 hover:border-red-500',
      badge: 'bg-red-600 text-white',
    },
    {
      title: 'Business',
      icon: Briefcase,
      text: 'Preparamos o adulto para o alcance de suas metas e objetivos. Planejamos a aula de acordo com a necessidade do aluno.',
      accent: 'border-blue-500/50 hover:border-[#0f2c59]',
      badge: 'bg-[#1e3a8a] text-white',
    },
    {
      title: 'Intercâmbio',
      icon: Plane,
      text: 'O aluno é preparado para estudo, trabalho e/ou turismo para o nível de conhecimento pretendido e cultura para onde viajará.',
      accent: 'border-orange-400/70 hover:border-orange-500',
      badge: 'bg-orange-600 text-white',
    },
    {
      title: 'Conversação',
      icon: MessageSquare,
      text: 'Aulas focadas no listening e speaking. Todas as aulas da Teaching são focadas no entendimento, no ouvir e no falar. Para aulas focadas somente na conversação, orientamos para alunos a partir do intermediário.',
      accent: 'border-red-400/70 hover:border-red-500',
      badge: 'bg-red-700 text-white',
    },
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#d8ecfa] via-[#e8f4fc] to-[#cfe6f7] text-[#0f2c59] pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-sky-200"
    >
      {/* Background photograph related to the school with soft light-blue atmospheric integration */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src="/src/assets/images/hero_teaching_school_1793382647995.jpg"
          alt="Escola Teaching American and British English em São Carlos"
          className="w-full h-full object-cover object-center opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#d8ecfa]/85 via-[#e8f4fc]/78 to-[#cfe6f7]/92" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center space-y-10">
        {/* Centered Teaching Logo & Institutional Header */}
        <div className="text-center flex flex-col items-center space-y-4 max-w-3xl mx-auto">
          {/* Highlighted Centered Logo */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br from-[#0f2c59] via-[#1e3a8a] to-[#ea580c] text-white flex flex-col items-center justify-center shadow-xl border-4 border-white/90 relative">
              <span className="font-display font-black text-4xl sm:text-5xl tracking-tight leading-none">
                T
              </span>
              <span className="text-[11px] tracking-widest mt-0.5">🇺🇸🇬🇧</span>
            </div>

            <div className="space-y-1">
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#0f2c59]">
                {settings.school_name || 'Teaching'}
              </h1>
              <p className="font-display font-bold text-base sm:text-xl text-orange-600 tracking-wide uppercase">
                American and British English 🇺🇸🇬🇧
              </p>
            </div>
          </div>

          {/* Subtle institutional subtitle / photo caption strip */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-sky-200 text-xs sm:text-sm font-semibold text-[#0f2c59] shadow-xs">
            <Globe2 className="w-4 h-4 text-orange-600 shrink-0" />
            <span>Inglês para todas as idades • Presencial e online</span>
            <span className="text-sky-300 hidden sm:inline">|</span>
            <span className="text-red-600 font-bold">Aprenda sem medo de falar</span>
          </div>
        </div>

        {/* 6 Main Boxes Grid: Kids, Teens, Adults / Business, Intercâmbio, Conversação */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {programBoxes.map((box) => {
            const Icon = box.icon;
            return (
              <div
                key={box.title}
                className={`bg-white/92 backdrop-blur-md rounded-2xl border-2 ${box.accent} p-6 shadow-md hover:shadow-xl transition-all flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#0f2c59]">
                      {box.title}
                    </h2>
                    <span className={`w-9 h-9 rounded-xl ${box.badge} flex items-center justify-center shrink-0 shadow-xs`}>
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  <p className="text-sm text-[#0f2c59]/90 leading-relaxed font-medium">
                    {box.text}
                  </p>
                </div>

                <div className="pt-3 border-t border-sky-100 flex items-center justify-between text-xs">
                  <a
                    href={`https://wa.me/5516994065551?text=${encodeURIComponent(
                      `Olá! Conheci a Teaching pelo site e gostaria de saber mais sobre o programa ${box.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-orange-600 hover:text-orange-700 hover:underline flex items-center gap-1"
                  >
                    <span>Saiba mais no WhatsApp</span>
                  </a>
                  <button
                    onClick={onExploreCourses}
                    className="font-semibold text-[#0f2c59]/75 hover:text-[#0f2c59] cursor-pointer"
                  >
                    Ver cursos →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Centered School Highlight Photo & Action Buttons */}
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center space-y-6 pt-2">
          {/* Action Buttons: Instagram (Red/Orange) & WhatsApp (Green) as drawn in Página 1 */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/teaching.ensinodeingles/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-w-[260px] px-7 py-4 rounded-2xl bg-white hover:bg-red-50 text-red-600 border-2 border-red-500 font-display font-bold text-sm sm:text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3"
            >
              <Instagram className="w-5 h-5 text-red-600 shrink-0" />
              <span>Acesse nosso Instagram</span>
            </a>

            <a
              href="https://wa.me/5516994065551?text=Olá!%20Conheci%20a%20Teaching%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20as%20aulas%20de%20inglês."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-w-[260px] px-7 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white border-2 border-emerald-700 font-display font-bold text-sm sm:text-base transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-3"
            >
              <MessageCircle className="w-5 h-5 text-white shrink-0" />
              <span>Falar por WhatsApp</span>
            </a>
          </div>

          {/* Official Address Centered at Bottom of Página 1 */}
          <a
            href="#localizacao"
            className="inline-flex flex-wrap items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/80 hover:bg-white border border-sky-200 text-xs sm:text-sm font-bold text-[#0f2c59] shadow-xs transition-colors text-center"
          >
            <MapPin className="w-4 h-4 text-red-600 shrink-0" />
            <span>Avenida Dr. Carlos Botelho, 2490 – São Carlos/SP</span>
          </a>
        </div>
      </div>
    </section>
  );
};
