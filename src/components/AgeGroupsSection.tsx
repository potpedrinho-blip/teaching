import React from 'react';
import { Smile, Sparkles, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';

export const AgeGroupsSection: React.FC = () => {
  const groups = [
    {
      title: 'Teaching Kids (7 a 11 anos)',
      tag: 'Infância & Primeiros Passos',
      icon: Smile,
      description: 'Na infância, o inglês é assimilado com naturalidade sonora fantástica. Trabalhamos através de contação de histórias britânicas e americanas, jogos cooperativos e vivências lúdicas onde a criança se expressa com espontaneidade e carinho.',
      points: ['Ambiente seguro e acolhedor', 'Desenvolvimento da pronúncia correta', 'Construção da autoconfiança'],
      badgeColor: 'text-orange-900 bg-orange-50 border-orange-200',
    },
    {
      title: 'Teaching Teens (12 a 17 anos)',
      tag: 'Adolescência & Futuro',
      icon: Sparkles,
      description: 'Para os jovens, o inglês precisa ser interessante, conectado à tecnologia, cultura pop, músicas e debates globais. Ajudamos a quebrar a timidez típica da idade, preparando para vestibulares, intercâmbios e certificações internacionais.',
      points: ['Debates sobre temas atuais', 'Preparação para viagens e vestibulares', 'Projetos orais em equipe'],
      badgeColor: 'text-blue-900 bg-blue-50 border-blue-200',
    },
    {
      title: 'Adults (18+ anos)',
      tag: 'Adultos & Fluência Real',
      icon: GraduationCap,
      description: 'Ideal para quem já tentou outros métodos e sentia vergonha ou medo de errar. Aqui você fala desde o primeiro encontro, desenvolvendo segurança para viagens internacionais, vida acadêmica e conversas cotidianas sem travas.',
      points: ['Foco 100% no desinibimento', 'Horários flexíveis manhã/noite/sábados', 'Gramática prática aplicada à fala'],
      badgeColor: 'text-red-900 bg-red-50 border-red-200',
    },
    {
      title: 'Executive & Professional',
      tag: 'Carreira Internacional',
      icon: Briefcase,
      description: 'Inglês corporativo avançado para profissionais que precisam liderar reuniões com matrizes no exterior, conduzir apresentações persuasivas, redigir e-mails formais e participar de processos seletivos em multinacionais.',
      points: ['Vocabulário corporativo de ponta', 'Roleplays de negociação e reuniões', 'Simulação de entrevistas de emprego'],
      badgeColor: 'text-[#0f2c59] bg-slate-100 border-slate-300',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-orange-600">
            Todas as Fases da Vida
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f2c59] tracking-tight text-balance">
            Ensino estruturado para cada faixa etária.
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Uma criança não aprende da mesma forma que um adolescente ou um profissional em busca de recolocação.
            Na Teaching, o material pedagógico e a dinâmica de aula respeitam os interesses de cada fase.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {groups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-orange-300 hover:shadow-lg transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${group.badgeColor}`}>
                      {group.tag}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-800 shadow-sm">
                      <Icon className="w-5 h-5 text-orange-600" />
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-[#0f2c59]">
                    {group.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {group.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    {group.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/60">
                  <a
                    href={`https://wa.me/5516994065551?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20a%20modalidade%20${encodeURIComponent(
                      group.title
                    )}%20na%20Teaching.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#0f2c59] hover:text-orange-600 group transition-colors"
                  >
                    <span>Consultar disponibilidade de turmas</span>
                    <ArrowRight className="w-3.5 h-3.5 text-orange-500 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
