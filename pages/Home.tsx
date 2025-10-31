
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { useTranslation } from '../hooks/useTranslation';
import { mockEvents } from '../data/mock';
import { Dove } from '../components/icons/Icons';

const Home = () => {
    const { t } = useTranslation();
    const verse = {
        text: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.",
        reference: "Juan 3:16"
    };

    const schedule = [
        { day: 'Domingo', time: '10:00 AM - Culto Principal' },
        { day: 'Miércoles', time: '7:30 PM - Estudio Bíblico' },
        { day: 'Viernes', time: '8:00 PM - Noche de Jóvenes' },
        { day: 'Sábado', time: '9:00 AM - Reunión de Oración' },
    ];

    return (
        <div className="fade-in">
            {/* Hero Section */}
            <section className="relative bg-deep-blue text-white h-[60vh] md:h-[80vh] flex items-center justify-center text-center">
                <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{backgroundImage: `url(https://picsum.photos/seed/church/1920/1080)`}}></div>
                <div className="relative z-10 p-4">
                    <Dove className="h-20 w-20 text-soft-gold mx-auto mb-4"/>
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Asamblea de Dios en el Perú - Piura</h1>
                    <p className="text-lg md:text-2xl italic font-serif max-w-3xl mx-auto mb-6">"{verse.text}"</p>
                    <p className="text-md md:text-xl font-semibold mb-8">{verse.reference}</p>
                    <Button to="/contacto" size="lg" variant="primary">{t('visitUs')}</Button>
                </div>
            </section>

            {/* Schedule Section */}
            <section className="py-16 bg-light-bg dark:bg-dark-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-serif font-bold text-deep-blue dark:text-white mb-4">{t('weeklySchedule')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-8">
                        {schedule.map(item => (
                            <div key={item.day} className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-md">
                                <h3 className="text-xl font-bold font-serif text-soft-gold">{item.day}</h3>
                                <p className="text-gray-600 dark:text-gray-300 mt-2">{item.time}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Access Section */}
             <section className="py-16">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <Link to="/oracion" className="group">
                           <Card className="p-8">
                                <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white group-hover:text-soft-gold transition-colors">{t('prayerRequests')}</h3>
                           </Card>
                        </Link>
                         <Link to="/estudios" className="group">
                           <Card className="p-8">
                                <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white group-hover:text-soft-gold transition-colors">{t('bibleStudies')}</h3>
                           </Card>
                        </Link>
                         <Link to="/testimonios" className="group">
                           <Card className="p-8">
                                <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white group-hover:text-soft-gold transition-colors">{t('testimonials')}</h3>
                           </Card>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Events Section */}
            <section className="py-16 bg-light-bg dark:bg-dark-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-serif font-bold text-center text-deep-blue dark:text-white mb-12">{t('featuredEvents')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {mockEvents.map(event => (
                            <Card 
                                key={event.id}
                                media={
                                    <div className="aspect-video">
                                        <img className="w-full h-full object-cover rounded-t-lg" src={event.imageUrl} alt={event.title} />
                                    </div>
                                }
                            >
                                <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white">{event.title}</h3>
                                <p className="text-soft-gold font-semibold mt-1">{event.date}</p>
                                <p className="text-gray-600 dark:text-gray-300 mt-4 flex-grow">{event.description}</p>
                                <div className="mt-6">
                                    <Button to="/noticias" variant="outline">Ver más</Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;