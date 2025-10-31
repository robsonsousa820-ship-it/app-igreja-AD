
import React from 'react';
import Card from '../components/ui/Card';
import { mockEvents } from '../data/mock';

const News = () => {
    return (
        <div className="fade-in">
            <header className="bg-deep-blue text-white py-20 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl font-serif font-bold">Noticias y Avisos</h1>
                    <p className="mt-4 text-lg text-gray-300">Mantente informado sobre todo lo que sucede en nuestra congregación.</p>
                </div>
            </header>

            <section className="py-16 bg-light-bg dark:bg-dark-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...mockEvents, ...mockEvents].map((event, index) => ( // Dummmy data duplication
                             <Card 
                                key={`${event.id}-${index}`} 
                                media={
                                    <div className="aspect-video">
                                        <img className="w-full h-full object-cover rounded-t-lg" src={event.imageUrl} alt={event.title} />
                                    </div>
                                }
                             >
                                <span className="text-sm bg-soft-gold text-white px-2 py-1 rounded-full">{event.category}</span>
                                <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white mt-3">{event.title}</h3>
                                <p className="text-soft-gold font-semibold mt-1">{event.date}</p>
                                <p className="text-gray-600 dark:text-gray-300 mt-4">{event.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default News;
