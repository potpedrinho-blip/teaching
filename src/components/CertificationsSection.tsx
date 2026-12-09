import React from 'react';
import { Award, ExternalLink, CheckCircle2, Globe2, MessageCircle } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const cefrLevels = [
    {
      level: 'A1',
      name: 'Iniciante (Beginner)',
      description:
        'Compreende e utiliza expressões cotidianas familiares e frases básicas para necessidades imediatas.',
      certifications: 'Cambridge A1 Movers / Preparação inicial',
    },
    {
      level: 'A2',
      name: 'Básico (Elementary)',
      description:
        'Comunica-se em tarefas simples e rotineiras, compreendendo frases frequentes sobre família, compras e trabalho.',
      certifications: 'Cambridge A2 Key (KET) • TOEIC Bridge',
    },
    {
      level: 'B1',
      name: 'Intermediário (Intermediate)',
      description:
        'Lida com a maioria das situações em viagens, descreve experiências e sustenta conversas sobre temas familiares.',
      certifications: 'Cambridge B1 Preliminary (PET) • TOEFL iBT (42–71) • TOEIC (550+)',
    },
    {
      level: 'B2',
      name: 'Intermediário Superior (Upper-Intermediate)',
      description:
        'Interage com fluência e naturalidade com falantes nativos, compreendendo textos complexos e debates técnicos.',
      certifications: 'Cambridge B2 First (FCE) • TOEFL iBT (72–94) • TOEIC (785+)',
    },
    {
      level: 'C1',
      name: 'Avançado (Advanced)',
      description:
        'Expressa-se de forma fluente e espontânea em contextos acadêmicos, sociais e profissionais exigentes.',
      certifications: 'Cambridge C1 Advanced (CAE) • TOEFL iBT (95–120) • TOEIC (945+)',
    },
    {
      level: 'C2',
      name: 'Proficiente (Proficiency)',
      description:
        'Compreende praticamente tudo o que ouve ou lê, expressando-se com precisão e domínio pleno das nuances do idioma.',
      certifications: 'Cambridge C2 Proficiency (CPE) • Nível máximo internacional',
    },
  ];

  return (
    <section id="certificacoes" className="py-16 lg:py-24 bg-slate-100 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Title in Orange + Subtitle in Navy Blue (Matching Sketch 4 Notes) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-orange-200 text-orange-600 text-xs font-extrabold uppercase tracking-wider shadow-xs">
            <Award className="w-4 h-4 text-orange-600" />
            <span>Referência Internacional</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-orange-600 tracking-tight">
            Certificações Internacionais
          </h2>

          <p className="text-base sm:text-lg text-[#0f2c59] font-semibold leading-relaxed">
            Trabalhamos de acordo com o Quadro Comum Europeu – Referência Internacional de Nível de Conhecimento e Carga Horária.
          </p>

          <p className="text-sm sm:text-base text-[#0f2c59]/90 font-medium leading-relaxed">
            O aluno alcança o nível de conhecimento e é preparado para alcançar a Certificação Internacional que pretende —{' '}
            <strong className="font-bold text-[#0f2c59]">Cambridge, TOEFL iBT, TOEIC e outras</strong>.
          </p>

          <div className="pt-2">
            <a
              href="https://www.britishcouncil.org.br/quadro-comum-europeu-de-referencia-para-linguas-cefr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-orange-50 border-2 border-[#0f2c59]/25 hover:border-orange-500 text-[#0f2c59] font-bold text-xs sm:text-sm shadow-sm transition-all"
            >
              <Globe2 className="w-4 h-4 text-orange-600 shrink-0" />
              <span>Acessar Quadro Comum Europeu (CEFR) — British Council</span>
              <ExternalLink className="w-3.5 h-3.5 text-orange-600 shrink-0" />
            </a>
          </div>
        </div>

        {/* Main Sketch 4 Layout: "Alcance / Seja Proficiente" -> Levels & Equivalent Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Side Callout: Alcance / Seja Proficiente */}
          <div className="lg:col-span-4 flex flex-col justify-between p-8 rounded-3xl bg-white border-2 border-[#0f2c59]/15 shadow-md space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-widest text-orange-600 block">
                Sua Jornada no Idioma
              </span>
              <div className="space-y-1">
                <div className="font-display font-black text-3xl sm:text-4xl text-[#0f2c59]">
                  Alcance.
                </div>
                <div className="font-display font-black text-3xl sm:text-4xl text-orange-600">
                  Seja Proficiente.
                </div>
              </div>
              <p className="text-sm text-[#0f2c59] font-medium leading-relaxed pt-2">
                Cada etapa da nossa metodologia conduz você de forma estruturada pelo Quadro Comum Europeu (CEFR),
                garantindo base sólida para comprovar sua proficiência no Brasil e no exterior.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-200">
              <div className="flex items-start gap-2.5 text-xs font-semibold text-[#0f2c59]">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>Cambridge English Qualifications</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs font-semibold text-[#0f2c59]">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>TOEFL iBT</span>
              </div>
              <div className="flex items-start gap-2.5 text-xs font-semibold text-[#0f2c59]">
                <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>TOEIC e outras certificações internacionais</span>
              </div>

              <div className="pt-3">
                <a
                  href="https://wa.me/5516994065551?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20a%20preparação%20para%20Certificações%20Internacionais%20na%20Teaching."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl bg-[#0f2c59] hover:bg-[#1e3a8a] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-orange-400" />
                  <span>Preparar para Certificação</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side: Explanation of each Knowledge Level & Equivalent Certification */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cefrLevels.map((item) => (
              <div
                key={item.level}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 hover:border-orange-400 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-black text-xl text-orange-600">
                      Nível {item.level}
                    </span>
                    <span className="text-xs font-bold text-[#0f2c59] bg-slate-100 px-2.5 py-1 rounded-lg">
                      {item.name}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#0f2c59]/90 font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs">
                  <span className="text-[11px] uppercase font-bold text-orange-600 block">
                    Certificação Equivalente
                  </span>
                  <span className="font-bold text-[#0f2c59] mt-0.5 block">
                    {item.certifications}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
