import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockMinistries, mockLeaders } from '../data/mock';
import NotFound from './NotFound';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useTranslation } from '../hooks/useTranslation';

const MinistryDetail = () => {
    const { ministryId } = useParams<{ ministryId: string }>();
    const { t } = useTranslation();
    const ministry = mockMinistries.find(m => m.id === ministryId);
    const leader = ministry?.leaderId ? mockLeaders.find(l => l.id === String(ministry.leaderId)) : null;

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [whatsapp, setWhatsapp] = useState('');
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    if (!ministry) {
        return <NotFound />;
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!name || !phone || !email) {
            setError(t('fillAllFieldsError'));
            return;
        }

        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setSubmitted(true);
            // Reset form fields
            setName('');
            setPhone('');
            setWhatsapp('');
            setEmail('');
            // Hide success message after a while
            setTimeout(() => setSubmitted(false), 6000);
        }, 1500);
    };

    return (
        <div className="fade-in">
            {/* Hero Section */}
            <header className="relative h-[50vh] bg-deep-blue">
                <img src={ministry.imageUrl} alt={ministry.name} className="absolute inset-0 w-full h-full object-cover opacity-30" />
                <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-4">
                    <h1 className="text-5xl md:text-6xl font-serif font-bold">{ministry.name}</h1>
                    <p className="mt-4 text-xl text-gray-200 max-w-2xl">{ministry.description}</p>
                </div>
            </header>

            <main className="py-16 bg-light-bg dark:bg-dark-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-serif font-bold text-deep-blue dark:text-white mb-4">Nuestra Misión</h2>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            {ministry.detailedDescription || 'No hay una descripción detallada disponible.'}
                        </p>

                        {ministry.galleryImages && ministry.galleryImages.length > 0 && (
                             <section className="mt-12">
                                <h2 className="text-3xl font-serif font-bold text-deep-blue dark:text-white mb-6">Galería</h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {ministry.galleryImages.map((img, index) => (
                                        <div key={index} className="aspect-square overflow-hidden rounded-lg shadow-lg">
                                            <img src={img} alt={`${ministry.name} - Imagen ${index + 1}`} className="w-full h-full object-cover" />
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                        
                        <section id="participate-form" className="mt-12 scroll-mt-20">
                           <Card className="p-8">
                             {submitted ? (
                                <div className="text-center p-8 transition-opacity duration-500">
                                    <h2 className="text-2xl font-bold font-serif text-green-600">{t('interestSent')}</h2>
                                    <p className="text-gray-600 dark:text-gray-300 mt-2">{t('interestSentMessage')}</p>
                                </div>
                             ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="text-center">
                                        <h2 className="text-3xl font-bold font-serif text-deep-blue dark:text-white">{t('participateFormTitle')}</h2>
                                        <p className="text-gray-600 dark:text-gray-400 mt-2">{t('participateFormSubtitle')}</p>
                                    </div>
                                    
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}*</label>
                                        <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold" />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('phone')}*</label>
                                            <input type="tel" id="phone" value={phone} onChange={e => setPhone(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold" />
                                        </div>
                                        <div>
                                            <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('whatsappOptional')}</label>
                                            <input type="tel" id="whatsapp" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold" />
                                        </div>
                                    </div>

                                     <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('email')}*</label>
                                        <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold" />
                                    </div>
                                    
                                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                                    
                                    <div className="text-center pt-4">
                                        <Button type="submit" size="lg" className="w-full md:w-auto" disabled={loading}>
                                            {loading ? t('sending') : t('sendInterest')}
                                        </Button>
                                    </div>
                                </form>
                             )}
                           </Card>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-8">
                        {leader && (
                            <Card className="text-center">
                                <img src={leader.imageUrl} alt={leader.name} className="w-24 h-24 rounded-full object-cover mx-auto -mt-12 border-4 border-white dark:border-dark-card shadow-lg" />
                                <div className="mt-4">
                                    <h4 className="text-lg font-semibold text-deep-blue dark:text-white">Líder del Ministerio</h4>
                                    <h3 className="text-xl font-bold text-soft-gold">{leader.name}</h3>
                                    <p className="mt-2 text-gray-600 dark:text-gray-300 text-sm">{leader.bio}</p>
                                </div>
                            </Card>
                        )}

                        {ministry.schedule && ministry.schedule.length > 0 && (
                            <Card>
                                <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white mb-4">Horarios</h3>
                                <ul className="space-y-3">
                                    {ministry.schedule.map((item, index) => (
                                        <li key={index} className="border-b border-gray-200 dark:border-gray-700 pb-2">
                                            <p className="font-bold text-soft-gold">{item.activity}</p>
                                            <p className="text-gray-600 dark:text-gray-300">{item.day} - {item.time}</p>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        )}
                        
                        <div className="text-center">
                            <Link to="/ministerios" className="font-medium text-soft-gold hover:text-yellow-500 transition-colors">
                                &larr; Volver a todos los ministerios
                            </Link>
                        </div>
                    </aside>

                </div>
            </main>
        </div>
    );
};

export default MinistryDetail;