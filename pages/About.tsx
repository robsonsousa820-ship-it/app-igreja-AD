import React from 'react';
import Card from '../components/ui/Card';
import { mockLeaders } from '../data/mock';

const About = () => {
  return (
    <div className="fade-in">
      <header className="bg-deep-blue text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-serif font-bold">Quiénes Somos</h1>
          <p className="mt-4 text-lg text-gray-300">Conociendo nuestra historia, misión y el corazón de nuestra casa.</p>
        </div>
      </header>
      
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img src="https://picsum.photos/seed/church-building/800/600" alt="Fachada de la iglesia" className="rounded-lg shadow-2xl" />
          </div>
          <div>
            <h2 className="text-3xl font-serif font-bold text-deep-blue dark:text-white">Nuestra Historia</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
              La Asamblea de Dios en el Perú - Piura fue fundada en 1980 por un grupo de creyentes apasionados por compartir el Evangelio. Con humildes comienzos, la iglesia ha crecido hasta convertirse en una comunidad vibrante que impacta la ciudad con el amor de Cristo. A lo largo de los años, hemos sido testigos de la fidelidad de Dios en cada paso.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-light-bg dark:bg-dark-bg py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card>
                <h3 className="text-2xl font-serif font-bold text-soft-gold">Misión</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">Exaltar a Dios, edificar a los creyentes y evangelizar al mundo.</p>
            </Card>
            <Card>
                <h3 className="text-2xl font-serif font-bold text-soft-gold">Visión</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">Ser una iglesia de influencia que transforme nuestra ciudad y las naciones para Cristo.</p>
            </Card>
            <Card>
                <h3 className="text-2xl font-serif font-bold text-soft-gold">Valores</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">Fe, Amor, Servicio, Integridad y Comunidad.</p>
            </Card>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-center text-deep-blue dark:text-white mb-12">Liderazgo Pastoral</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockLeaders.map((leader) => (
              <Card key={leader.id} className="text-center">
                <img src={leader.imageUrl} alt={leader.name} className="w-32 h-32 rounded-full object-cover mx-auto -mt-16 border-4 border-white dark:border-dark-card shadow-lg" />
                <div className="mt-4">
                    <h3 className="text-xl font-bold text-deep-blue dark:text-white">{leader.name}</h3>
                    <p className="text-soft-gold font-semibold">{leader.role}</p>
                    <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">{leader.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;