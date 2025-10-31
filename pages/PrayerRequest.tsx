import React, { useState } from 'react';
import Button from '../components/ui/Button';
import { useTranslation } from '../hooks/useTranslation';

const PrayerRequest = () => {
    const { t } = useTranslation();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [request, setRequest] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!name || !email || !request) {
            alert("Por favor, complete todos los campos.");
            return;
        }
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setSubmitted(true);
            setName('');
            setEmail('');
            setRequest('');
            setLoading(false);
            setTimeout(() => setSubmitted(false), 5000); // Reset form view after 5 seconds
        }, 1000);
    };

    return (
        <div className="fade-in flex flex-col h-full">
            <header className="bg-deep-blue text-white py-20 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl font-serif font-bold">{t('prayerRequests')}</h1>
                    <p className="mt-4 text-lg text-gray-300">"Porque donde están dos o tres congregados en mi nombre, allí estoy yo en medio de ellos." - Mateo 18:20</p>
                </div>
            </header>

            <section className="flex-grow flex items-center justify-center py-16 bg-light-bg dark:bg-dark-bg">
                <div className="max-w-2xl w-full mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white dark:bg-dark-card p-8 rounded-lg shadow-2xl">
                        {submitted ? (
                            <div className="text-center p-8">
                                <h2 className="text-2xl font-bold font-serif text-green-600">{t('prayerRequestSent')}</h2>
                                <p className="text-gray-600 dark:text-gray-300 mt-2">Que la paz de Dios que sobrepasa todo entendimiento guarde tu corazón.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit}>
                                <h2 className="text-3xl font-bold font-serif text-center text-deep-blue dark:text-white mb-8">{t('sendPrayerRequest')}</h2>
                                <div className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('name')}</label>
                                        <input type="text" name="name" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold" />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('email')}</label>
                                        <input type="email" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold" />
                                    </div>
                                    <div>
                                        <label htmlFor="request" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('request')}</label>
                                        <textarea id="request" name="request" rows={5} value={request} onChange={(e) => setRequest(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold"></textarea>
                                    </div>
                                    <div className="text-center">
                                        <Button type="submit" size="lg" className="w-full" disabled={loading}>
                                            {loading ? 'Enviando...' : t('send')}
                                        </Button>
                                    </div>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PrayerRequest;