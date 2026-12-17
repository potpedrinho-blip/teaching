import React, { useState } from 'react';
import { Plus, Minus, MessageCircle } from 'lucide-react';

export const DifferentialsAndFAQ: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Como buscar pela melhor proposta de ensino?',
      answer:
        'A melhor proposta é aquela que respeita o seu perfil, sua faixa etária, sua disponibilidade de tempo e seus objetivos. Na Teaching, realizamos uma conversa acolhedora para entender suas expectativas (Kids, Teens, Adults, Business, Intercâmbio ou Conversação) e indicar o formato ideal entre aulas presenciais, online ao vivo, particulares ou em grupos.',
    },
    {
      question: 'Como saber meu nível de Inglês?',
      answer:
        'Seguimos o Quadro Comum Europeu (CEFR — A1 ao C2), referência internacional de nível de conhecimento e carga horária. Antes da matrícula, nossa equipe realiza uma avaliação diagnóstica acolhedora (sem pressão) para identificar seu nível atual de entendimento, fala, audição, leitura e escrita.',
    },
    {
      question: 'Quanto tempo consigo me formar em Inglês?',
      answer:
        'O tempo varia conforme o nível inicial do aluno, a carga horária semanal escolhida e a dedicação às orientações de estudo. Como trabalhamos de acordo com o Quadro Comum Europeu (CEFR), cada etapa possui metas claras para que você evolua com consistência até alcançar a plena autonomia do idioma.',
    },
    {
      question: 'Como alcançar um certificado e quanto tempo?',
      answer:
        'Na Teaching, o aluno desenvolve o nível de conhecimento necessário segundo o Quadro Comum Europeu e recebe preparação direcionada para a Certificação Internacional que pretende — como Cambridge, TOEFL iBT, TOEIC e outras. O prazo depende do nível atual do estudante e do exame desejado; nossa equipe monta um planejamento personalizado para essa conquista.',
    },
    {
      question: 'Quanto custa um curso de Inglês?',
      answer:
        'O investimento varia de acordo com o programa (Kids, Teens, Adults, Business, Intercâmbio ou Conversação), a modalidade escolhida (Presencial, Online ao vivo, Particular ou em Grupo) e a carga horária ideal para a sua rotina. Fale conosco pelo WhatsApp para receber uma proposta personalizada para a sua necessidade.',
    },
  ];

  return (
    <div className="bg-slate-100 border-t border-slate-200">
      {/* PÁGINA 5: PERGUNTAS FREQUENTES (Fundo cinza-claro, título em laranja, perguntas em azul marinho) */}
      <section id="faq" className="py-16 lg:py-20 bg-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-orange-600 tracking-tight">
              Perguntas Frequentes
            </h2>
            <p className="text-[#0f2c59] font-medium text-sm sm:text-base leading-relaxed">
              Tire suas principais dúvidas sobre propostas de ensino, nivelamento, certificações e valores.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border bg-white overflow-hidden transition-all shadow-sm ${
                    isOpen ? 'border-orange-400 shadow-md' : 'border-slate-200 hover:border-[#0f2c59]/30'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-[#0f2c59] flex items-center gap-3">
                      <span className="text-orange-600 font-black">—</span>
                      <span>{faq.question}</span>
                    </span>
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isOpen ? 'bg-orange-50 text-orange-600' : 'bg-slate-100 text-[#0f2c59]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 text-[#0f2c59]/90 text-sm sm:text-base leading-relaxed border-t border-slate-100 space-y-3">
                      <p>{faq.answer}</p>
                      <div>
                        <a
                          href={`https://wa.me/5516994065551?text=${encodeURIComponent(
                            `Olá! Vi as Perguntas Frequentes no site da Teaching e gostaria de saber: ${faq.question}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Tirar essa dúvida no WhatsApp</span>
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
    </div>
  );
};
