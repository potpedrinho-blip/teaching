import React, { useState } from 'react';
import { Course } from '../types/database';
import { BookOpen, Users, Clock, Globe, ArrowRight, Check, X, MessageSquare, Sparkles } from 'lucide-react';

interface CoursesSectionProps {
  courses: Course[];
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ courses }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [modalCourse, setModalCourse] = useState<Course | null>(null);

  const filters = [
    { id: 'all', label: 'Todos os Cursos' },
    { id: 'kids', label: 'Kids & Juniors' },
    { id: 'teens', label: 'Teens' },
    { id: 'adults', label: 'Adultos & Geral' },
    { id: 'cambridge', label: 'Preparatório Cambridge' },
  ];

  const filteredCourses = courses.filter((course) => {
    if (selectedFilter === 'all') return true;
    const lowerName = course.name.toLowerCase();
    const lowerAge = course.age_group.toLowerCase();
    const lowerLevel = course.level.toLowerCase();

    if (selectedFilter === 'kids') return lowerName.includes('kids') || lowerAge.includes('criança');
    if (selectedFilter === 'teens') return lowerName.includes('teen') || lowerAge.includes('adolescente');
    if (selectedFilter === 'adults') return lowerAge.includes('adult') || lowerName.includes('general') || lowerName.includes('business');
    if (selectedFilter === 'cambridge') return lowerName.includes('cambridge') || lowerLevel.includes('cambridge');
    return true;
  });

  return (
    <section id="cursos" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs uppercase font-extrabold tracking-widest text-orange-600">
              Formações & Modalidades
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0f2c59] tracking-tight text-balance">
              Cursos desenvolvidos para o seu momento de vida.
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Presencial na sede de São Carlos ou 100% online ao vivo. Turmas reduzidas com acompanhamento próximo,
              respeitando seu ritmo e foco de aprendizagem.
            </p>
          </div>

          {/* Interactive filter pills/buttons */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/80 rounded-xl self-start md:self-auto">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                  selectedFilter === filter.id
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-orange-300 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden group"
            >
              {/* Course Image */}
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100 relative">
                <img
                  src={course.image_url || '/src/assets/images/interactive_learning_room_1793382649733.jpg'}
                  alt={course.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-[#0f2c59]/90 text-white backdrop-blur-sm">
                    {course.modality}
                  </span>
                  {course.is_featured && (
                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-gradient-to-r from-orange-600 to-red-600 text-white backdrop-blur-sm flex items-center gap-1 shadow-sm">
                      <Sparkles className="w-3 h-3" />
                      Destaque
                    </span>
                  )}
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  {/* Metadata line without pills */}
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span className="text-[#0f2c59] font-bold">{course.age_group}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.level}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-slate-900 group-hover:text-[#0f2c59] transition-colors leading-snug">
                    {course.name}
                  </h3>

                  <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Highlights list */}
                  {course.highlights && course.highlights.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      {course.highlights.slice(0, 3).map((hl, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                          <span className="truncate">{hl}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    onClick={() => setModalCourse(course)}
                    className="text-xs font-bold text-[#0f2c59] hover:text-orange-600 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>Ver detalhes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={`https://wa.me/5516994065551?text=Olá!%20Gostaria%20de%20saber%20valores%20e%20horários%20do%20curso%20${encodeURIComponent(
                      course.name
                    )}%20na%20Teaching.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 text-xs font-bold text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 rounded-xl transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Matricule-se</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-slate-800">Nenhum curso encontrado nesta categoria</h4>
            <p className="text-sm text-slate-500 mt-1">
              Novos cursos podem ser adicionados pela administração a qualquer momento.
            </p>
          </div>
        )}
      </div>

      {/* Course Detail Modal */}
      {modalCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
              <img
                src={modalCourse.image_url || '/src/assets/images/interactive_learning_room_1793382649733.jpg'}
                alt={modalCourse.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setModalCourse(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-950 transition-colors cursor-pointer"
                aria-label="Fechar modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-orange-600 mb-1">
                  <span>{modalCourse.modality}</span>
                  <span>·</span>
                  <span>{modalCourse.age_group}</span>
                </div>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-[#0f2c59]">
                  {modalCourse.name}
                </h3>
              </div>

              <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
                <p>{modalCourse.description}</p>
                {modalCourse.additional_info && (
                  <div className="p-4 rounded-xl bg-orange-50/50 border border-orange-200 text-slate-700">
                    <strong className="block text-[#0f2c59] font-bold mb-1">Informações Adicionais:</strong>
                    {modalCourse.additional_info}
                  </div>
                )}
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs">
                <div>
                  <span className="text-slate-500 block font-medium">Nível</span>
                  <span className="font-bold text-[#0f2c59] mt-0.5 block">{modalCourse.level}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-medium">Duração Estimada</span>
                  <span className="font-bold text-[#0f2c59] mt-0.5 block">{modalCourse.duration}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-medium">Modalidade</span>
                  <span className="font-bold text-[#0f2c59] mt-0.5 block">{modalCourse.modality}</span>
                </div>
              </div>

              {/* Highlights */}
              {modalCourse.highlights && modalCourse.highlights.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-400">
                    Diferenciais deste programa
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {modalCourse.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-orange-600 shrink-0" />
                        <span className="font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-end gap-3">
                <button
                  onClick={() => setModalCourse(null)}
                  className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                >
                  Voltar
                </button>
                <a
                  href={`https://wa.me/5516994065551?text=Olá!%20Gostaria%20de%20me%20matricular%20no%20curso%20${encodeURIComponent(
                    modalCourse.name
                  )}%20da%20Teaching.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Quero me matricular via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
