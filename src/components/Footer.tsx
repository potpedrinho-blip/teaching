import React from 'react';
import { SiteSettings } from '../types/database';
import { Phone, MapPin, Instagram, Shield, GraduationCap } from 'lucide-react';

interface FooterProps {
  settings: SiteSettings;
  onOpenStudentPortal: () => void;
  onOpenAdminPanel: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  onOpenStudentPortal,
  onOpenAdminPanel,
}) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 & 2: Brand Lockup & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0f2c59] to-[#ea580c] text-white flex items-center justify-center font-bold text-xl tracking-tight shadow-md border border-orange-500/30">
                T
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-black text-2xl text-white tracking-tight">
                    Teaching
                  </span>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-slate-800 border border-slate-700">
                    <svg viewBox="0 0 480 480" className="w-3.5 h-3.5 rounded-full shrink-0" aria-label="Estados Unidos">
                      <path fill="#bd3d44" d="M0 0h480v480H0" />
                      <path stroke="#fff" strokeWidth="37" d="M0 55.3h480M0 129h480M0 203h480M0 277h480M0 351h480M0 425h480" />
                      <path fill="#192f5d" d="M0 0h260v258.5H0" />
                    </svg>
                    <svg viewBox="0 0 480 480" className="w-3.5 h-3.5 rounded-full shrink-0" aria-label="Reino Unido">
                      <path fill="#012169" d="M0 0h480v480H0z" />
                      <path fill="#FFF" d="m0 0 480 480M480 0 0 480" stroke="#FFF" strokeWidth="90" />
                      <path fill="#C8102E" d="m0 0 480 480M480 0 0 480" stroke="#C8102E" strokeWidth="45" />
                      <path fill="#FFF" d="M180 0v480h120V0H180zM0 180v120h480V180H0z" />
                      <path fill="#C8102E" d="M0 200v80h480v-80H0zM200 0v480h80V0h-80z" />
                    </svg>
                  </span>
                </div>
                <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                  American and British English
                </div>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Inglês para todas as idades • Presencial e online. Método próprio focado em destreza comunicativa sem medo
              de falar, aliado à excelência da parceria oficial Cambridge.
            </p>

            <div className="pt-2 flex items-center gap-4">
              <a
                href="https://www.instagram.com/teaching.ensinodeingles/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-orange-500 hover:text-orange-400 text-slate-400 flex items-center justify-center transition-colors"
                aria-label="Instagram da Teaching"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/5516994065551"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-600 hover:text-emerald-400 flex items-center justify-center transition-colors"
                aria-label="WhatsApp da Teaching"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 3: Navegação */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">Início & Programas</a>
              </li>
              <li>
                <a href="#modalidades" className="hover:text-white transition-colors">Modalidades de Ensino</a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">Sobre a Teaching</a>
              </li>
              <li>
                <a href="#certificacoes" className="hover:text-white transition-colors">Certificações Internacionais</a>
              </li>
              <li>
                <a href="#cursos" className="hover:text-white transition-colors">Cursos</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">Perguntas Frequentes</a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-white transition-colors">Localização</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Acesso Acadêmico */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Portais Acadêmicos
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={onOpenStudentPortal}
                  className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-orange-400" />
                  <span>Portal do Aluno (Notas & Boletim)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAdminPanel}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer text-left"
                >
                  <Shield className="w-3.5 h-3.5 text-slate-500" />
                  <span>Área da Secretaria & Coordenação</span>
                </button>
              </li>
              <li className="pt-2 text-[11px] text-slate-500 leading-relaxed">
                Acesso exclusivo para alunos matriculados e equipe autorizada da Teaching.
              </li>
            </ul>
          </div>

          {/* Col 5: Localização e Atendimento */}
          <div className="space-y-3 text-xs">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Sede São Carlos
            </h4>
            <div className="space-y-2 text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>Avenida Dr. Carlos Botelho, 2490 • São Carlos, SP</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>+55 (16) 99406-5551</span>
              </div>
            </div>
            <div className="pt-2">
              <span className="inline-block px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] text-orange-400 font-medium">
                Aprenda sem medo de falar.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Teaching — American and British English. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-4">
            <span>Privacidade & LGPD</span>
            <span>·</span>
            <span>São Carlos - SP, Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
