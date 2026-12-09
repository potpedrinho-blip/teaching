import React, { useState } from 'react';
import { LogIn, GraduationCap, Shield, Menu, X, PhoneCall } from 'lucide-react';
import { SiteSettings } from '../types/database';

interface NavbarProps {
  settings: SiteSettings;
  onOpenStudentPortal: () => void;
  onOpenAdminPanel: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  onOpenStudentPortal,
  onOpenAdminPanel,
  onOpenContact,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Top micro announcement bar */}
      <div className="bg-[#0b1d3a] text-white text-xs py-1.5 px-4 border-b border-blue-950/60">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-bold text-orange-400">Teaching São Carlos</span>
            <span className="text-blue-300/40 hidden sm:inline">·</span>
            <span className="text-slate-200 hidden sm:inline">Presencial e online para todas as idades</span>
            <span className="text-blue-300/40 hidden md:inline">·</span>
            <span className="text-orange-200 hidden md:inline">Método próprio + Parceria Cambridge</span>
          </div>
          <div className="flex items-center gap-4 text-slate-300">
            <a
              href="https://wa.me/5516994065551?text=Olá!%20Gostaria%20de%20informações%20sobre%20as%20matrículas%20na%20Teaching."
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1.5 font-medium"
            >
              <PhoneCall className="w-3 h-3 text-emerald-400" />
              <span>(16) 99406-5551</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main 3-zone Header Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a href="#" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0f2c59] via-[#ea580c] to-[#dc2626] text-white flex items-center justify-center font-bold text-xl tracking-tight shadow-sm border border-slate-200">
            T
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-2xl tracking-tight text-[#0f2c59] group-hover:text-[#ea580c] transition-colors">
                Teaching
              </span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-orange-50 border border-orange-200 text-orange-900 font-semibold tracking-wide">
                🇺🇸🇬🇧
              </span>
            </div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider -mt-0.5">
              American & British English
            </span>
          </div>
        </a>

        {/* Zone 2: Navigation Links */}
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

        {/* Zone 3: Primary Actions (Student Portal & School Access) */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenStudentPortal}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-[#0f2c59] bg-blue-50/80 hover:bg-blue-100/90 rounded-xl transition-colors border border-blue-200 whitespace-nowrap cursor-pointer shadow-xs"
          >
            <GraduationCap className="w-4 h-4 text-orange-600" />
            <span>Portal do Aluno</span>
          </button>

          <button
            onClick={onOpenAdminPanel}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-[#0f2c59] hover:bg-slate-100 rounded-xl transition-colors border border-transparent hover:border-slate-200 whitespace-nowrap cursor-pointer"
            title="Acesso Secretaria e Coordenação"
          >
            <Shield className="w-3.5 h-3.5 text-slate-400" />
            <span>Área da Escola</span>
          </button>

          <a
            href="https://wa.me/5516994065551?text=Olá!%20Conheci%20a%20Teaching%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20os%20cursos%20de%20inglês."
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 rounded-xl transition-all shadow-sm hover:shadow-md whitespace-nowrap"
          >
            Fale Conosco
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center gap-2">
          <button
            onClick={onOpenStudentPortal}
            className="p-2 text-orange-600 bg-orange-50 rounded-lg sm:hidden hover:bg-orange-100 transition-colors"
            title="Portal do Aluno"
          >
            <GraduationCap className="w-5 h-5" />
          </button>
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
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-slate-900 rounded-lg shadow-sm"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Entrar no Portal do Aluno</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdminPanel();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 px-4 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Acesso Administrativo / Funcionárias</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
