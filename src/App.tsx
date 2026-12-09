/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ModalidadesSection } from './components/ModalidadesSection';
import { CertificationsSection } from './components/CertificationsSection';
import { CoursesSection } from './components/CoursesSection';
import { GallerySection } from './components/GallerySection';
import { DifferentialsAndFAQ } from './components/DifferentialsAndFAQ';
import { LocationAndContact } from './components/LocationAndContact';
import { Footer } from './components/Footer';
import { StudentPortal } from './components/StudentPortal';
import { AdminPanel } from './components/AdminPanel';
import { dataService } from './services/dataService';
import { Course, SiteSettings } from './types/database';
import { MessageSquare, ArrowUp, GraduationCap } from 'lucide-react';

export default function App() {
  const [settings, setSettings] = useState<SiteSettings>(() => dataService.getSettings());
  const [courses, setCourses] = useState<Course[]>(() => dataService.getCourses());

  const [studentPortalOpen, setStudentPortalOpen] = useState(false);
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Sync state if administrative changes happen
  const refreshData = () => {
    setSettings(dataService.getSettings());
    setCourses(dataService.getCourses());
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToCourses = () => {
    const el = document.getElementById('cursos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contato');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-[#0f2c59] selection:text-orange-300">
      {/* Primary Navigation */}
      <Navbar
        settings={settings}
        onOpenStudentPortal={() => setStudentPortalOpen(true)}
        onOpenAdminPanel={() => setAdminPanelOpen(true)}
        onOpenContact={scrollToContact}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Página 1: Hero Section */}
        <Hero settings={settings} onExploreCourses={scrollToCourses} />

        {/* Página 2: Modalidades de Ensino */}
        <ModalidadesSection />

        {/* Sobre a Teaching, Metodologia, American & British & Cambridge */}
        <AboutSection settings={settings} />

        {/* Página 4: Certificações Internacionais & CEFR */}
        <CertificationsSection />

        {/* Cursos Cadastrados pela Escola (Dynamic from database) */}
        <CoursesSection courses={courses} />

        {/* Galeria de Fotos da Escola e Ambientes de Aula */}
        <GallerySection />

        {/* Diferenciais e Página 5: Perguntas Frequentes (FAQ) */}
        <DifferentialsAndFAQ />

        {/* Localização em São Carlos & Contato Oficial */}
        <LocationAndContact settings={settings} />
      </main>

      {/* Institutional Footer */}
      <Footer
        settings={settings}
        onOpenStudentPortal={() => setStudentPortalOpen(true)}
        onOpenAdminPanel={() => setAdminPanelOpen(true)}
      />

      {/* Student Portal Modal */}
      {studentPortalOpen && (
        <StudentPortal onClose={() => setStudentPortalOpen(false)} />
      )}

      {/* Admin Panel Modal */}
      {adminPanelOpen && (
        <AdminPanel
          onClose={() => setAdminPanelOpen(false)}
          onRefreshData={refreshData}
        />
      )}

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        {/* Quick Portal Shortcut Pill */}
        <button
          onClick={() => setStudentPortalOpen(true)}
          className="hidden md:flex items-center gap-2 px-3.5 py-2 bg-[#0b1d3a]/95 hover:bg-[#071326] text-white rounded-full shadow-lg border border-orange-500/30 text-xs font-semibold backdrop-blur-sm transition-all hover:scale-105 cursor-pointer"
          title="Acessar Portal do Aluno"
        >
          <GraduationCap className="w-4 h-4 text-orange-400" />
          <span>Área do Aluno</span>
        </button>

        {/* Official WhatsApp Floating Bubble */}
        <a
          href="https://wa.me/5516994065551?text=Olá!%20Conheci%20a%20Teaching%20pelo%20site%20e%20gostaria%20de%20conversar%20sobre%20as%20aulas%20de%20inglês."
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl transition-all hover:scale-110 relative group"
          aria-label="Falar no WhatsApp oficial da Teaching"
        >
          <MessageSquare className="w-6 h-6 fill-current" />
          <span className="absolute right-16 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            WhatsApp: (16) 99406-5551
          </span>
        </a>

        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-slate-950 shadow-md flex items-center justify-center transition-all hover:bg-slate-100 cursor-pointer"
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
