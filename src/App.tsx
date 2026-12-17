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
import { ArrowUp } from 'lucide-react';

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

        {/* Cursos Cadastrados pela Escola (Dynamic from database) */}
        <CoursesSection courses={courses} />

        {/* Sobre a Teaching, Metodologia, American & British & Cambridge */}
        <AboutSection settings={settings} />

        {/* Página 4: Certificações Internacionais & CEFR */}
        <CertificationsSection />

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
        {/* Official WhatsApp Floating Bubble */}
        <a
          href="https://wa.me/5516994065551?text=Olá!%20Conheci%20a%20Teaching%20pelo%20site%20e%20gostaria%20de%20conversar%20sobre%20as%20aulas%20de%20inglês."
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl transition-all hover:scale-110 relative group"
          aria-label="Falar no WhatsApp oficial da Teaching"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7" aria-hidden="true">
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.094 1.156 1.031 2.141 1.359 2.453 1.516.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.813.859 2.125 1.016.313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
          </svg>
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
