import React from 'react';
import { MapPin } from 'lucide-react';
import teachingFachadaHorizontal from '../assets/images/teaching_fachada_horizontal.jpg';

export const GallerySection: React.FC = () => {
  const verticalPhotos = [
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_15.49.22_5cf2478c.jpeg',
      alt: 'Fachada Teaching — Placa e número 2490',
      position: 'object-center',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_15.49.22__1__04a3eb26.jpeg',
      alt: 'Entrada da escola Teaching',
      position: 'object-[center_65%]',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_15.49.22__2__27578261.jpeg',
      alt: 'Sala de reuniões e conversação da Teaching',
      position: 'object-[center_60%]',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_15.49.22__3__71446398.jpeg',
      alt: 'Sala de aula da Teaching',
      position: 'object-center',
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

        {/* Real School Photos Grid (sem legenda) */}
        <div className="space-y-6">
          {/* Featured wide exterior facade photo (corrigida na horizontal) */}
          <div className="group relative rounded-2xl overflow-hidden border border-blue-900 bg-blue-950 shadow-xl">
            <div className="w-full aspect-[16/9] max-h-[520px] overflow-hidden">
              <img
                src={teachingFachadaHorizontal}
                alt="Fachada da escola Teaching — Avenida Doutor Carlos Botelho, 2490"
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          </div>

          {/* 4 portrait real school photos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {verticalPhotos.map((item, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden border border-blue-900 bg-blue-950 shadow-xl"
              >
                <div className="w-full aspect-[3/4] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={`w-full h-full object-cover ${item.position} group-hover:scale-105 transition-transform duration-700`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
