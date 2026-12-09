import React, { useState } from 'react';
import { MapPin, Phone, Instagram, Send, Navigation, Clock, CheckCircle2, MessageSquare, ExternalLink } from 'lucide-react';
import { SiteSettings } from '../types/database';

interface LocationAndContactProps {
  settings: SiteSettings;
}

export const LocationAndContact: React.FC<LocationAndContactProps> = ({ settings }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [courseInterest, setCourseInterest] = useState('General English (American & British)');
  const [modality, setModality] = useState('Presencial em São Carlos');
  const [submitted, setSubmitted] = useState(false);

  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=Avenida+Doutor+Carlos+Botelho+2490+Sao+Carlos+SP';

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const message = `Olá! Meu nome é ${name} (${phone}). Conheci a Teaching pelo site e tenho interesse no curso ${courseInterest} (${modality}). Gostaria de informações sobre horários e valores!`;
    const whatsappUrl = `https://wa.me/5516994065551?text=${encodeURIComponent(message)}`;

    setSubmitted(true);
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="localizacao" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-orange-600">
            Venha Nos Conhecer
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f2c59] tracking-tight text-balance">
            Localização e Contato Oficial
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Estamos situados em ponto nobre e de fácil acesso em São Carlos, com estacionamento e salas climatizadas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Location & Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0f2c59] to-[#1e40af] text-white flex items-center justify-center shrink-0 shadow-md">
                    <MapPin className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-lg text-[#0f2c59]">
                      Endereço da Sede
                    </h3>
                    <p className="text-slate-700 text-sm leading-relaxed">
                      Avenida Doutor Carlos Botelho, 2490 <br />
                      São Carlos – SP, Brasil <br />
                      CEP 13560-250
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#0f2c59] bg-white hover:bg-orange-50 rounded-xl border border-blue-200 transition-colors shadow-xs"
                  >
                    <Navigation className="w-3.5 h-3.5 text-red-600" />
                    <span>Abrir localização no Google Maps</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>
              </div>

              {/* Contact Channels */}
              <div className="space-y-3">
                <a
                  href="https://wa.me/5516994065551?text=Olá!%20Conheci%20a%20Teaching%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20as%20matrículas."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/60 hover:bg-emerald-100/70 flex items-center justify-between transition-colors group shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-emerald-800 font-bold uppercase">WhatsApp Oficial</div>
                      <div className="text-sm font-black text-slate-900">+55 (16) 99406-5551</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 group-hover:underline">Conversar</span>
                </a>

                <a
                  href="https://www.instagram.com/teaching.ensinodeingles/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-orange-200 bg-orange-50/60 hover:bg-orange-100/70 flex items-center justify-between transition-colors group shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-orange-500 via-red-500 to-[#0f2c59] text-white flex items-center justify-center">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-orange-900 font-bold uppercase">Instagram Oficial</div>
                      <div className="text-sm font-black text-slate-900">@teaching.ensinodeingles</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-orange-800 group-hover:underline">Seguir</span>
                </a>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-semibold uppercase">Horário de Atendimento</div>
                    <div className="text-xs text-slate-700 font-medium">Segunda a Sexta: 08h às 21h • Sábados: 08h às 13h</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div id="contato" className="bg-gradient-to-br from-[#08182f] via-[#0f2c59] to-[#091b33] text-white p-8 sm:p-10 rounded-3xl border-2 border-blue-900 shadow-2xl relative overflow-hidden">
              <div className="space-y-2 mb-6">
                <span className="text-xs uppercase font-extrabold tracking-widest text-orange-400">
                  Agende sua Aula Experimental
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Dê o primeiro passo para falar inglês sem medo.
                </h3>
                <p className="text-slate-200 text-sm">
                  Preencha o formulário abaixo para receber nossa grade completa de horários e valores pelo WhatsApp.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-950/70 border border-emerald-500/50 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="text-lg font-bold text-white">Mensagem Enviada!</h4>
                  <p className="text-xs text-emerald-200 max-w-md mx-auto">
                    Você foi redirecionado para o WhatsApp da Teaching. Nossa equipe pedagógica responderá em instantes.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-white underline hover:text-emerald-300 cursor-pointer pt-2"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                        Seu Nome Completo
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Amanda Silveira"
                        className="w-full px-4 py-3 rounded-xl bg-blue-950/80 border border-blue-800 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-orange-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                        WhatsApp com DDD
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(16) 99999-9999"
                        className="w-full px-4 py-3 rounded-xl bg-blue-950/80 border border-blue-800 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-orange-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                        Curso de Interesse
                      </label>
                      <select
                        value={courseInterest}
                        onChange={(e) => setCourseInterest(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-blue-950/80 border border-blue-800 text-white text-sm focus:outline-none focus:border-orange-400 transition-colors cursor-pointer"
                      >
                        <option value="General English (American & British)">General English (American & British)</option>
                        <option value="Preparatório Oficial Cambridge">Preparatório Oficial Cambridge (B2/C1)</option>
                        <option value="Teaching Kids (7 a 11 anos)">Teaching Kids (7 a 11 anos)</option>
                        <option value="Teaching Teens (12 a 17 anos)">Teaching Teens (12 a 17 anos)</option>
                        <option value="Business English Executivo">Business English Executivo</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-200 mb-1.5">
                        Modalidade Preferida
                      </label>
                      <select
                        value={modality}
                        onChange={(e) => setModality(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-blue-950/80 border border-blue-800 text-white text-sm focus:outline-none focus:border-orange-400 transition-colors cursor-pointer"
                      >
                        <option value="Presencial em São Carlos">Presencial em São Carlos (Carlos Botelho)</option>
                        <option value="Online ao vivo">Online ao vivo</option>
                        <option value="Híbrido flexível">Híbrido flexível</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-bold text-sm transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer border border-orange-400/40"
                    >
                      <Send className="w-4 h-4" />
                      <span>Falar com a Teaching no WhatsApp Oficial</span>
                    </button>
                  </div>

                  <div className="text-center text-[11px] text-slate-300 pt-2">
                    Ao enviar, você concorda com o contato da equipe da Teaching. Seus dados estão protegidos sob nossa política de privacidade (LGPD).
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
