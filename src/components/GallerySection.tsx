import React from 'react';
import { MapPin } from 'lucide-react';
import heroSchoolImg from '../assets/images/hero_teaching_school_1793382647995.jpg';
import cambridgePrepImg from '../assets/images/cambridge_prep_class_1793382648876.jpg';
import cultureImg from '../assets/images/american_british_culture_1793382649209.jpg';
import interactiveRoomImg from '../assets/images/interactive_learning_room_1793382649733.jpg';

export const GallerySection: React.FC = () => {
  const photos = [
    {
      src: heroSchoolImg,
      alt: 'Teaching — Espaço da escola',
      aspect: 'col-span-1 md:col-span-2 lg:col-span-2 row-span-2',
    },
    {
      src: cambridgePrepImg,
      alt: 'Teaching — Sala de aula',
      aspect: 'col-span-1 md:col-span-1 lg:col-span-1',
    },
    {
      src: cultureImg,
      alt: 'Teaching — Ambiente de estudos',
      aspect: 'col-span-1 md:col-span-1 lg:col-span-1',
    },
    {
      src: interactiveRoomImg,
      alt: 'Teaching — Espaço interativo',
      aspect: 'col-span-1 md:col-span-2 lg:col-span-2',
    },
  ];

  return (
    <section id="galeria" className="py-20 bg-[#08182f] text-white border-y border-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs uppercase font-extrabold tracking-widest text-orange-400">
              Nossa Infraestrutura
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight text-balance">
              Conheça a Teaching por dentro.
            </h2>
            <p className="text-slate-200 text-base leading-relaxed">
              Ambiente que inspira aprendizagem.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-300">
            <MapPin className="w-4 h-4 text-red-400 shrink-0" />
            <span>Avenida Doutor Carlos Botelho, 2490 • São Carlos, SP</span>
          </div>
        </div>

        {/* Mosaic Photo Grid (sem legenda) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((item, idx) => (
            <div
              key={idx}
              className={`group relative rounded-2xl overflow-hidden border border-blue-900 bg-blue-950 shadow-xl ${item.aspect}`}
            >
              <div className="w-full h-72 sm:h-80 lg:h-full min-h-[280px] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
