import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

interface ExperienceProps {
  isDark: boolean;
}

export function Experience({ isDark }: ExperienceProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experience = [
    {
      institution: 'Tata Consultancy Services',
      role: 'Assistant System Engineer',
      period: 'October 2026 – Present',
      location: 'Bangalore',
      domain: 'BFSI',
      image: 'https://www.tcs.com/content/dam/global-tcs/en/images/who-we-are/media-kit/tcs-light-logo.png',
    },
  ];

  return (
    <section
      id="experience"
      ref={ref}
      className="py-16 px-8"
      style={{
        background: isDark ? '#0B1221' : '#ffffff',
      }}
    >
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2
            className={`text-4xl md:text-5xl font-bold mb-3 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Experience
          </h2>
          <p
            className={`text-lg mb-2 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Professional work experience
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-700 rounded-full mx-auto" />
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {experience.map((item, index) => (
            <motion.div
              key={item.institution}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative min-h-[400px] rounded-2xl overflow-hidden shadow-2xl group bg-gray-950"
            >
              <div className="absolute inset-0">
                <img
                  src={item.image}
                  alt={item.institution}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.62) 38%, rgba(0,0,0,0.08) 75%, rgba(0,0,0,0) 100%)',
                  }}
                />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-green-500 to-green-700 flex-shrink-0">
                    <Briefcase className="text-white" size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-white leading-tight">
                    {item.institution}
                  </h3>
                </div>

                <p className="text-gray-200 font-semibold mb-2 text-base">
                  {item.role}
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-green-400" />
                    <span className="text-gray-300 text-sm">{item.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-green-400" />
                    <span className="text-gray-300 text-sm">{item.location}</span>
                  </div>
                </div>

                <div className="inline-block">
                  <span className="px-4 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-green-500 to-green-700 text-white shadow-lg">
                    {item.domain}
                  </span>
                </div>
              </div>

              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                style={{
                  boxShadow: 'inset 0 0 60px rgba(0, 200, 83, 0.3)',
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
