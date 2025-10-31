import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import { mockMinistries } from '../data/mock';

const Ministries = () => {
  return (
    <div className="fade-in">
      <header className="bg-deep-blue text-white py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-serif font-bold">Ministerios</h1>
          <p className="mt-4 text-lg text-gray-300">Encontrando tu lugar para servir y crecer en comunidad.</p>
        </div>
      </header>

      <section className="py-16 bg-light-bg dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
            {mockMinistries.map((ministry) => (
              <Link key={ministry.id} to={`/ministerios/${ministry.id}`} className="group">
                <Card 
                  className="h-full"
                  media={
                      <div className="aspect-video overflow-hidden">
                          <img className="w-full h-full object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-105" src={ministry.imageUrl} alt={ministry.name} />
                      </div>
                  }
                >
                  <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white group-hover:text-soft-gold transition-colors duration-300">{ministry.name}</h3>
                  <p className="text-soft-gold font-semibold mt-1">Liderado por: {ministry.leader}</p>
                  <p className="text-gray-600 dark:text-gray-300 mt-4 flex-grow">{ministry.description}</p>
                   <div className="mt-4">
                        <span className="font-semibold text-soft-gold">
                            Ver más &rarr;
                        </span>
                    </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Ministries;