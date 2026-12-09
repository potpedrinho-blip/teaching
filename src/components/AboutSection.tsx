import React, { useState } from 'react';
import { Award, Compass, HeartHandshake, Mic2, BookOpen, Check, Layers, ChevronRight, MessageCircle } from 'lucide-react';
import { SiteSettings } from '../types/database';

interface AboutSectionProps {
  settings: SiteSettings;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ settings }) => {
  const [activeVocabTab, setActiveVocabTab] = useState<'daily' | 'travel' | 'work'>('daily');

  const vocabData = {
    daily: [
      { us: 'Apartment', uk: 'Flat', pt: 'Apartamento' },
      { us: 'Elevator', uk: 'Lift', pt: 'Elevador' },
      { us: 'Cookie', uk: 'Biscuit', pt: 'Biscoito / Bolacha' },
      { us: 'Pants', uk: 'Trousers', pt: 'Calça' },
    ],
    travel: [
      { us: 'Subway', uk: 'Underground / Tube', pt: 'Metrô' },
      { us: 'Vacation', uk: 'Holiday', pt: 'Férias' },
      { us: 'Gas / Gasoline', uk: 'Petrol', pt: 'Gasolina' },
      { us: 'Baggage / Luggage', uk: 'Luggage', pt: 'Bagagem' },
    ],
    work: [
      { us: 'Resume', uk: 'CV (Curriculum Vitae)', pt: 'Currículo' },
      { us: 'Schedule (/ˈskɛdʒuːl/)', uk: 'Schedule (/ˈʃɛdjuːl/)', pt: 'Cronograma' },
      { us: 'Mail', uk: 'Post', pt: 'Correspondência / Correio' },
      { us: 'Cell phone', uk: 'Mobile phone', pt: 'Celular' },
    ],
  };

  return (
    <div className="space-y-24 py-16 lg:py-24">
      {/* 1. SOBRE A TEACHING */}
      <section id="sobre" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Photo Showcase */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white">
                <img
                  src="/src/assets/images/american_british_culture_1793382649209.jpg"
                  alt="Espaço cultural e de estudos na Teaching São Carlos"
                  className="w-full aspect-[4/3] object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -right-4 sm:bottom-6 sm:-right-6 bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 text-white p-5 rounded-2xl shadow-xl max-w-xs border border-orange-400/40">
                <div className="font-display font-black text-lg leading-tight">
                  Aprenda sem medo de falar.
                </div>
                <p className="text-xs text-orange-100 mt-1 leading-relaxed">
                  Teaching — American and British English. Presencial em São Carlos e Online ao vivo.
                </p>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div className="space-y-2">
              <div className="text-xs uppercase font-extrabold tracking-widest text-orange-600">
                Sobre a Teaching
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f2c59] tracking-tight text-balance">
                Uma escola pensada e feita para atender a todas as idades e perfis.
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#0f2c59]/90 font-medium leading-relaxed">
              Buscamos atender o aluno da forma que ele precisa para que suas aspirações e sonhos sejam conquistados.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Localizada na <strong className="text-[#0f2c59] font-semibold">Avenida Dr. Carlos Botelho, 2490 – São Carlos/SP</strong>,
              a Teaching une acolhimento, método próprio e alinhamento ao Quadro Comum Europeu (CEFR) para que cada estudante
              aprenda inglês com confiança real, sem medo de falar.
            </p>

            {/* Nossos Diferenciais - Official Copy */}
            <div className="p-6 rounded-2xl bg-slate-100 border border-slate-200 space-y-4">
              <h3 className="font-display font-extrabold text-lg text-orange-600 uppercase tracking-wide">
                Nossos diferenciais
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <HeartHandshake className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base font-semibold text-[#0f2c59]">
                    Atendimento com empatia e acolhimento
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Compass className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base font-semibold text-[#0f2c59]">
                    Buscamos atender todas as necessidades e expectativas do aluno
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-[#0f2c59] shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base font-semibold text-[#0f2c59]">
                    O aluno recebe todas as orientações de estudos para alcançar a plena autonomia do idioma.
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-1">
              <a
                href="https://wa.me/5516994065551?text=Olá!%20Gostaria%20de%20agendar%20uma%20visita%20para%20conhecer%20a%20Teaching%20em%20São%20Carlos."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0f2c59] hover:text-orange-600 group transition-colors"
              >
                <span>Venha conhecer a Teaching na Av. Dr. Carlos Botelho, 2490</span>
                <ChevronRight className="w-4 h-4 text-orange-500 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOSSA METODOLOGIA */}
      <section id="metodologia" className="bg-[#0a1c36] text-white py-20 border-y border-blue-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-orange-400">
              Método Próprio Teaching
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight text-balance">
              Todas as aulas são focadas no entendimento, no ouvir e no falar.
            </h2>
            <p className="text-slate-200 text-base leading-relaxed">
              Do Kids ao Business e Preparatórios Internacionais, planejamos cada etapa de estudos de acordo com os
              objetivos acadêmicos, profissionais e pessoais de cada aluno.
            </p>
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
                04. Padrão CEFR & Certificações
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Progressão estruturada pelo Quadro Comum Europeu preparando para Cambridge, TOEFL iBT, TOEIC e outras.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INGLÊS AMERICANO E BRITÂNICO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="text-xs uppercase font-extrabold tracking-widest text-orange-600">
                Global Versatility
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f2c59] tracking-tight text-balance">
                American & British English: por que dominar ambos?
              </h2>
            </div>

            <p className="text-base text-slate-600 leading-relaxed">
              No mundo globalizado, seu interlocutor pode ser um cliente de Londres, um colega de equipe em Nova York,
              um pesquisador de Edimburgo ou um parceiro na Califórnia.
            </p>

            <p className="text-base text-slate-600 leading-relaxed">
              Na Teaching, você não fica refém de uma única variante linguística. Treinamos seus ouvidos para decodificar
              diferentes entonações, vocabulários e estruturas gramaticais, dando a você autoridade e naturalidade internacional.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-slate-800 font-semibold">
                <Check className="w-5 h-5 text-orange-600 shrink-0" />
                <span>Compreensão ampla de filmes, podcasts e séries sem legendas</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-800 font-semibold">
                <Check className="w-5 h-5 text-red-600 shrink-0" />
                <span>Facilidade em entrevistas de emprego internacionais e imigração</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-800 font-semibold">
                <Check className="w-5 h-5 text-[#0f2c59] shrink-0" />
                <span>Zero estranhamento com gírias e expressões locais em viagens</span>
              </div>
            </div>
          </div>

          {/* Interactive Vocabulary Comparison Card */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl border-2 border-slate-200 shadow-xl overflow-hidden">
              <div className="p-6 bg-[#0f2c59] text-white flex items-center justify-between border-b border-blue-900">
                <div>
                  <div className="text-xs text-orange-400 font-bold uppercase tracking-wider">
                    Comparativo Prático
                  </div>
                  <div className="font-display font-bold text-lg mt-0.5">
                    Vocabulário US 🇺🇸 vs. UK 🇬🇧
                  </div>
                </div>

                {/* Filter tabs with Orange and Red active indicators */}
                <div className="flex items-center gap-1 p-1 bg-blue-950 rounded-xl text-xs font-bold">
                  <button
                    onClick={() => setActiveVocabTab('daily')}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      activeVocabTab === 'daily'
                        ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Cotidiano
                  </button>
                  <button
                    onClick={() => setActiveVocabTab('travel')}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      activeVocabTab === 'travel'
                        ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Viagens
                  </button>
                  <button
                    onClick={() => setActiveVocabTab('work')}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      activeVocabTab === 'work'
                        ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Trabalho
                  </button>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {vocabData[activeVocabTab].map((item, idx) => (
                  <div key={idx} className="p-4 sm:p-5 hover:bg-slate-50 transition-colors">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Significado: <span className="text-[#0f2c59] font-black">{item.pt}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 rounded-xl bg-blue-50/80 border border-blue-200">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-blue-950 mb-0.5">
                          <span>🇺🇸 American</span>
                        </div>
                        <div className="text-sm sm:text-base font-bold text-blue-900">{item.us}</div>
                      </div>

                      <div className="p-3 rounded-xl bg-red-50/80 border border-red-200">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-red-950 mb-0.5">
                          <span>🇬🇧 British</span>
                        </div>
                        <div className="text-sm sm:text-base font-bold text-red-900">{item.uk}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-100 text-center">
                <span className="text-xs text-slate-600 font-medium">
                  Na Teaching, você aprende as sutilezas de pronúncia, ortografia e ritmo de cada variante.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PARCERIA CAMBRIDGE */}
      <section id="cambridge" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#08182f] via-[#0f2c59] to-[#1e3a8a] text-white p-8 sm:p-12 lg:p-16 border-2 border-blue-900 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-300 text-xs font-bold">
                <Award className="w-4 h-4 text-orange-400" />
                <span>Cambridge Assessment English Partner</span>
              </div>

              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white text-balance">
                Excelência certificada com padrão Cambridge.
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                A Teaching mantém parceria acadêmica estruturada com os padrões Cambridge, preparando nossos estudantes para as
                certificações de proficiência mais respeitadas do planeta (como B2 First, C1 Advanced e C2 Proficiency).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="text-2xl font-black text-orange-400 font-display">Vitalício</div>
                  <div className="text-xs text-slate-300 mt-1">O certificado Cambridge não expira após dois anos.</div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="text-2xl font-black text-white font-display">25.000+</div>
                  <div className="text-xs text-slate-300 mt-1">Instituições, universidades e empresas aceitam mundialmente.</div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="text-2xl font-black text-red-400 font-display">Simulados</div>
                  <div className="text-xs text-slate-300 mt-1">Treinamento prático sob condições reais de exame.</div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/5516994065551?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20o%20preparatório%20Cambridge%20na%20Teaching."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>Consultar turmas Cambridge no WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-xs aspect-[4/3] rounded-2xl overflow-hidden border-2 border-orange-400/30 shadow-2xl">
                <img
                  src="/src/assets/images/cambridge_prep_class_1793382648876.jpg"
                  alt="Estudantes preparando-se para Cambridge na Teaching"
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
