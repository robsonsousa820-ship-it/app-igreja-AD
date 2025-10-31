import React from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { Facebook, Instagram, Youtube, Twitter } from '../components/icons/Icons';
import Button from '../components/ui/Button';

const Contact = () => {
    const { t } = useTranslation();

    return (
        <div className="fade-in">
            <header className="bg-deep-blue text-white py-20 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl font-serif font-bold">{t('contactUs')}</h1>
                    <p className="mt-4 text-lg text-gray-300">Estamos aquí para servirte. ¡Nos encantaría saber de ti!</p>
                </div>
            </header>

            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="bg-white dark:bg-dark-card p-8 rounded-lg shadow-xl">
                            <h2 className="text-3xl font-serif font-bold text-deep-blue dark:text-white mb-6">Información de Contacto</h2>
                            <div className="space-y-4 text-gray-600 dark:text-gray-300">
                                <p><strong>{t('address')}:</strong> Av. Grau 123, Piura, Perú</p>
                                <p><strong>Teléfono:</strong> +51 987 654 321</p>
                                <p><strong>{t('email')}:</strong> info@adpiura.org</p>
                                <p><strong>Horarios de Atención:</strong> Lunes a Viernes, 9 AM - 5 PM</p>
                            </div>

                            <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white mt-8 mb-4">{t('socialMedia')}</h3>
                            <div className="flex space-x-4">
                                <a href="#" className="text-deep-blue dark:text-gray-300 hover:text-soft-gold"><Facebook className="h-8 w-8" /></a>
                                <a href="#" className="text-deep-blue dark:text-gray-300 hover:text-soft-gold"><Instagram className="h-8 w-8" /></a>
                                <a href="#" className="text-deep-blue dark:text-gray-300 hover:text-soft-gold"><Youtube className="h-8 w-8" /></a>
                                <a href="#" className="text-deep-blue dark:text-gray-300 hover:text-soft-gold"><Twitter className="h-8 w-8" /></a>
                            </div>
                            <div className="mt-8">
                               <a href="https://wa.me/51987654321" target="_blank" rel="noopener noreferrer">
                                <Button size="lg" className="w-full">
                                    Contactar por WhatsApp
                                </Button>
                               </a>
                            </div>
                        </div>

                        {/* Map */}
                        <div>
                             <h2 className="text-3xl font-serif font-bold text-deep-blue dark:text-white mb-6">{t('ourLocation')}</h2>
                             <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3973.990422115664!2d-80.6353916852361!3d-5.19830599629161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x904a1b0235b2e3e9%3A0x66f7f3e8b8e0e6c5!2sPlaza%20de%20Armas%20de%20Piura!5e0!3m2!1ses-419!2spe!4v1672532456789!5m2!1ses-419!2spe"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen={true}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;