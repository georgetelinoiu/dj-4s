import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Music2, Radio, Users } from 'lucide-react';

interface ServicePackage {
  title: string;
  description: string;
  idealFor: string[];
  features: string[];
  icon: React.ReactNode;
  isPopular?: boolean;
}

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const packages: ServicePackage[] = [
    {
      title: 'DJ + solistă live pentru nuntă',
      description: 'Momentele cântate live alternează cu mixurile DJ-ului pe parcursul petrecerii. Repertoriul poate include muzică ușoară, de petrecere și populară, în funcție de preferințele voastre.',
      idealFor: ['Nunți', 'Botezuri', 'Aniversări', 'Petreceri tematice', 'Majorate', 'Evenimente corporate'],
      features: [
        'Lumină ambientală profesională',
        'Jocuri de lumini pentru accentuarea atmosferei',
        'Sonorizare completă pentru DJ și prestații live',
        'Fum ușor pentru crearea momentelor de efect',
      ],
      icon: <Music2 size={32} className="text-purple-400" />,
      isPopular: true,
    },
    {
      title: 'Pachet DJ Standard',
      description: 'Serviciul nostru de DJ profesionist oferă o experiență muzicală completă, personalizată în funcție de stilul evenimentului tău. Playlist-uri atent selecționate, mixaje dinamice și interacțiune cu publicul – totul pentru o atmosferă memorabilă.',
      idealFor: ['Petreceri private', 'Nunți', 'Botezuri', 'Majorate', 'Evenimente corporate'],
      features: [
        'Lumină ambientală elegantă',
        'Jocuri de lumini',
        'Sonorizare de înaltă calitate adaptată spațiului',
        'Efect de fum ușor pentru un plus de atmosferă',
      ],
      icon: <Radio size={32} className="text-purple-400" />,
    },
    {
      title: 'Pachet Acustic Premium',
      description: 'Un pachet rafinat ce aduce emoție și eleganță în orice cadru. Combinăm talentul artiștilor live cu mixaje profesionale pentru o experiență muzicală completă.',
      idealFor: ['Evenimente restrânse', 'Recepții', 'Ceremonii', 'Cocktailuri', 'Brunchuri'],
      features: [
        'Solist(ă) vocal cu repertoriu variat (jazz, soul, balade, pop clasic)',
        'Chitarist cu backing vocals',
        'Percuție live la cajón',
        'Pianistă la cerere',
        'DJ de fundal pentru tranziții line',
        'Lumină ambientală discretă și elegantă',
        'Sonorizare acustică profesională',
        'Efect de fum ușor, subtil și artistic',
      ],
      icon: <Users size={32} className="text-purple-400" />,
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-20 bg-black"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-accent-500">
              Muzică pentru nuntă cu DJ și solistă live
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-accent-500 mx-auto mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Alegeți pachetul cu DJ și solistă live, varianta cu DJ sau formula acustică cu voce, chitară și cajón.
            Adaptăm repertoriul și sonorizarea la eveniment.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:gap-y-0">
          {packages.map((pkg, index) => (
            <div
              key={pkg.title}
              className={`relative bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800 p-6 transition-all duration-700 md:grid md:row-span-6 md:grid-rows-[subgrid] md:pt-[3.25rem] ${pkg.isPopular ? 'pt-[3.25rem]' : ''} ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {pkg.isPopular && (
                <div className="absolute inset-x-0 top-0 bg-gradient-to-r from-purple-600 to-accent-500 text-white text-center text-sm py-1 font-medium">
                  Cel Mai Popular
                </div>
              )}
              <div className="contents">
                <div className="w-16 h-16 bg-purple-900/30 rounded-full flex items-center justify-center mb-6">
                  {pkg.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{pkg.title}</h3>
                <p className="text-gray-300 mb-6">{pkg.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-purple-400 mb-2">Ideal pentru:</h4>
                  <div className="flex flex-wrap gap-2">
                    {pkg.idealFor.map((item, i) => (
                      <span key={i} className="text-xs bg-purple-900/30 text-purple-300 px-3 py-1 rounded-full">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-start text-gray-300">
                      <span className="text-purple-500 mr-2">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>

                <a
                  href="#contact"
                  className={`flex items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300 ${
                    pkg.isPopular
                      ? 'bg-gradient-to-r from-purple-600 to-accent-500 font-medium hover:from-purple-700 hover:to-accent-700'
                      : 'bg-purple-700 font-semibold hover:bg-purple-600 active:bg-purple-800'
                  }`}
                >
                  Solicită Ofertă
                  {!pkg.isPopular && <ArrowRight size={18} aria-hidden="true" />}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-16 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h3 className="text-xl font-bold mb-3">Cât costă un DJ de nuntă cu solistă?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Prețul depinde de formula artistică, localitate, durata programului și echipamentele necesare.
            Trimite-ne data nunții, locația și pachetul care te interesează pentru o ofertă personalizată.
          </p>
          <a
            href="#contact"
            className="inline-block bg-gradient-to-r from-purple-600 to-accent-500 hover:from-purple-700 hover:to-accent-700 text-white font-medium py-3 px-8 rounded-full transition-all"
          >
            Solicită Ofertă Personalizată
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
