import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Calendar } from 'lucide-react';

interface TrainingProps {
  isDark: boolean;
}

export function Training({ isDark }: TrainingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const training = [
    {
      institution: 'Tata Consultancy Services',
      degree: 'TCS ILP - BFSI',
      period: 'October 2026 – December 2026',
      grade: 'C#, ASP.NET & .NET Framework',
      location: 'Bangalore',
      image: 'https://www.tcs.com/content/dam/global-tcs/en/images/who-we-are/media-kit/tcs-light-logo.png',
      imageFit: 'cover',
    },
    {
      institution: 'J-Spiders, Bhubaneswar',
      degree: 'Java Full Stack Training',
      period: 'Completed',
      grade: 'Java, Spring Boot, React & MySQL',
      location: 'Bhubaneswar',
      image: 'https://media.licdn.com/dms/image/v2/D560BAQGfuMdkbeLDbw/company-logo_200_200/B56Zx0w7WlIQAI-/0/1771485510329/jspiders___training__development_center_logo?e=2147483647&v=beta&t=yWITMGZcwtWI2mPN8QKIt9Z7DSykUZANqdg9zi1LJjQ',
      imageFit: 'contain',
    },
  ];

  return (
    <section
      id="training"
      ref={ref}
      className="py-16 px-8"
      style={{
        background: isDark ? '#111827' : '#f8f9fa',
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
            Training
          </h2>
          <p
            className={`text-lg mb-2 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Professional training and industry preparation
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-green-700 rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {training.map((item, index) => (
            <motion.div
              key={item.institution}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative min-h-[400px] rounded-2xl overflow-hidden shadow-2xl group ${
                item.imageFit === 'cover' ? 'bg-gray-950' : isDark ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              <div className="absolute inset-0">
                <img
                  src={item.image}
                  alt={item.institution}
                  className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                    item.imageFit === 'cover'
                      ? 'object-cover'
                      : 'object-contain p-16'
                  }`}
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
                    <GraduationCap className="text-white" size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-white leading-tight">
                    {item.institution}
                  </h3>
                </div>

                <p className="text-gray-200 font-semibold mb-2 text-base">
                  {item.degree}
                </p>

                <div className="flex items-center gap-2 mb-3">
                  <Calendar size={16} className="text-green-400" />
                  <span className="text-gray-300 text-sm">{item.period}</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-300 text-sm">{item.location}</span>
                </div>

                <div className="inline-block">
                  <span className="px-4 py-1.5 rounded-full text-sm font-bold bg-gradient-to-r from-green-500 to-green-700 text-white shadow-lg">
                    {item.grade}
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
