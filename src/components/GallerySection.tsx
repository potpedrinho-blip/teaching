import React from 'react';
import { Camera, MapPin } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const photos = [
    {
      src: '/src/assets/images/hero_teaching_school_1793382647995.jpg',
      title: 'Ambiente de Conversação e Prática Ativa',
      subtitle: 'Mesas integradas para debates dinâmicos e fala desinibida',
      aspect: 'col-span-1 md:col-span-2 lg:col-span-2 row-span-2',
    },
    {
      src: '/src/assets/images/cambridge_prep_class_1793382648876.jpg',
      title: 'Preparatório Oficial Cambridge',
      subtitle: 'Simulados oficiais e treinamento por competências',
      aspect: 'col-span-1 md:col-span-1 lg:col-span-1',
    },
    {
      src: '/src/assets/images/american_british_culture_1793382649209.jpg',
      title: 'Lounge Cultural & Biblioteca US/UK',
      subtitle: 'Acervo literário e espaço de imersão aconchegante',
      aspect: 'col-span-1 md:col-span-1 lg:col-span-1',
    },
    {
      src: '/src/assets/images/interactive_learning_room_1793382649733.jpg',
      title: 'Aprenda sem medo de falar',
      subtitle: 'Turmas reduzidas com professores acolhedores e apaixonados',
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
              Instalações pensadas para que você se sinta em casa. Um ambiente que inspira foco,
              acolhimento e paixão pelas línguas e culturas dos Estados Unidos e do Reino Unido.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-300">
            <MapPin className="w-4 h-4 text-red-400 shrink-0" />
            <span>Avenida Doutor Carlos Botelho, 2490 • São Carlos, SP</span>
          </div>
        </div>

        {/* Mosaic Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((item, idx) => (
            <div
              key={idx}
              className={`group relative rounded-2xl overflow-hidden border border-blue-900 bg-blue-950 shadow-xl ${item.aspect}`}
            >
              <div className="w-full h-72 sm:h-80 lg:h-full min-h-[280px] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Scrim Overlay with Title & Subtitle */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#08182f]/95 via-[#08182f]/40 to-transparent flex flex-col justify-end p-6">
                <h3 className="font-display font-bold text-lg text-white group-hover:text-orange-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
