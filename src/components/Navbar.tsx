import React, { useState } from 'react';
import { GraduationCap, Shield, Menu, X, Instagram } from 'lucide-react';
import { SiteSettings } from '../types/database';

interface NavbarProps {
  settings: SiteSettings;
  onOpenStudentPortal: () => void;
  onOpenAdminPanel: () => void;
  onOpenContact: () => void;
}

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.094 1.156 1.031 2.141 1.359 2.453 1.516.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.813.859 2.125 1.016.313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({
  onOpenStudentPortal,
  onOpenAdminPanel,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Top dark-blue bar: Instagram @ on left + WhatsApp number on right */}
      <div className="bg-[#0b1d3a] text-white text-xs py-2 px-4 border-b border-blue-950/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <a
            href="https://www.instagram.com/teaching.ensinodeingles/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-300 transition-colors flex items-center gap-2 font-semibold truncate"
          >
            <Instagram className="w-4 h-4 text-orange-400 shrink-0" />
            <span className="truncate">@teaching.ensinodeingles</span>
          </a>

          <a
            href="https://wa.me/5516994065551?text=Olá!%20Gostaria%20de%20informações%20sobre%20as%20matrículas%20na%20Teaching."
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-300 transition-colors flex items-center gap-2 font-semibold shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>(16) 99406-5551</span>
          </a>
        </div>
      </div>

      {/* Main Header Bar: Portal do Aluno (above) + Área da Escola (below) on left, nav links center/right */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-6">
        {/* Stacked Portal Actions (same pill format) */}
        <div className="flex flex-col gap-1.5 shrink-0">
          <button
            onClick={onOpenStudentPortal}
            className="flex items-center justify-center gap-2 px-4 py-1.5 text-xs font-bold text-[#0f2c59] bg-blue-50/90 hover:bg-blue-100 rounded-xl transition-colors border border-blue-200 whitespace-nowrap cursor-pointer shadow-xs min-w-[168px]"
          >
            <GraduationCap className="w-4 h-4 text-orange-600 shrink-0" />
            <span>Portal do Aluno</span>
          </button>

          <button
            onClick={onOpenAdminPanel}
            className="flex items-center justify-center gap-2 px-4 py-1.5 text-xs font-bold text-[#0f2c59] bg-blue-50/90 hover:bg-blue-100 rounded-xl transition-colors border border-blue-200 whitespace-nowrap cursor-pointer shadow-xs min-w-[168px]"
            title="Acesso Secretaria e Coordenação"
          >
            <Shield className="w-4 h-4 text-orange-600 shrink-0" />
            <span>Área da Escola</span>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-semibold text-slate-600">
          <a href="#inicio" className="hover:text-[#0f2c59] transition-colors whitespace-nowrap">
            Início
          </a>
          <a href="#modalidades" className="hover:text-[#0f2c59] transition-colors whitespace-nowrap">
            Modalidades
          </a>
          <a href="#sobre" className="hover:text-[#0f2c59] transition-colors whitespace-nowrap">
            Sobre
          </a>
          <a href="#certificacoes" className="hover:text-[#0f2c59] transition-colors whitespace-nowrap">
            Certificações
          </a>
          <a href="#cursos" className="hover:text-[#0f2c59] transition-colors whitespace-nowrap">
            Cursos
          </a>
          <a href="#faq" className="hover:text-[#0f2c59] transition-colors whitespace-nowrap">
            Perguntas
          </a>
          <a href="#localizacao" className="hover:text-[#0f2c59] transition-colors whitespace-nowrap">
            Contato
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drop menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2.5 text-sm font-medium text-slate-700">
            <a
              href="#inicio"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-orange-600 transition-colors"
            >
              Página Inicial
            </a>
            <a
              href="#modalidades"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-orange-600 transition-colors"
            >
              Modalidades
            </a>
            <a
              href="#sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-orange-600 transition-colors"
            >
              Sobre a Teaching
            </a>
            <a
              href="#certificacoes"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-orange-600 transition-colors"
            >
              Certificações Internacionais
            </a>
            <a
              href="#cursos"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-orange-600 transition-colors"
            >
              Cursos Cadastrados
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-orange-600 transition-colors"
            >
              Perguntas Frequentes
            </a>
            <a
              href="#localizacao"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-orange-600 transition-colors"
            >
              Localização & Contato
            </a>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenStudentPortal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#0f2c59] rounded-lg shadow-sm"
            >
              <GraduationCap className="w-4 h-4 text-orange-400" />
              <span>Entrar no Portal do Aluno</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdminPanel();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-[#0f2c59] bg-blue-50 border border-blue-200 rounded-lg"
            >
              <Shield className="w-4 h-4 text-orange-600" />
              <span>Área da Escola</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
