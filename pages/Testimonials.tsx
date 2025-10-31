import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { useTranslation } from '../hooks/useTranslation';
import { mockTestimonials } from '../data/mock';

const Testimonials = () => {
    const { t } = useTranslation();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [testimonyType, setTestimonyType] = useState<'text' | 'video'>('text');
    const [videoInputType, setVideoInputType] = useState<'link' | 'upload'>('link');
    const [textContent, setTextContent] = useState('');
    const [videoLink, setVideoLink] = useState('');
    const [videoFile, setVideoFile] = useState<File | null>(null);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const resetForm = () => {
        setName('');
        setEmail('');
        setPhone('');
        setTestimonyType('text');
        setTextContent('');
        setVideoLink('');
        setVideoFile(null);
        setError('');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!name || !email || (testimonyType === 'text' && !textContent) || (testimonyType === 'video' && !videoLink && !videoFile)) {
            setError("Por favor, complete todos los campos requeridos.");
            return;
        }

        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setSubmitted(true);
            resetForm();
            setLoading(false);
            setTimeout(() => setSubmitted(false), 5000); // Reset form view after 5 seconds
        }, 1500);
    };
    
    return (
        <div className="fade-in">
            <header className="bg-deep-blue text-white py-20 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl font-serif font-bold">{t('testimonials')}</h1>
                    <p className="mt-4 text-lg text-gray-300">"Y ellos le han vencido por medio de la sangre del Cordero y de la palabra del testimonio de ellos." - Apocalipsis 12:11</p>
                </div>
            </header>

            {/* Form Section */}
            <section className="py-16">
                 <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Card className="overflow-visible">
                         <div className="p-8">
                            {submitted ? (
                                <div className="text-center p-8 transition-opacity duration-500">
                                    <h2 className="text-2xl font-bold font-serif text-green-600">{t('testimonialSent')}</h2>
                                    <p className="text-gray-600 dark:text-gray-300 mt-2">Tu historia es una bendición. ¡Gracias por compartirla!</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <h2 className="text-3xl font-bold font-serif text-center text-deep-blue dark:text-white">{t('shareYourTestimony')}</h2>
                                    
                                    {/* Personal Info */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('name')}*</label>
                                            <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold" />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('email')}*</label>
                                            <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold" />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('phoneOptional')}</label>
                                        <input type="tel" id="phone" value={phone} onChange={e => setPhone(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold" />
                                    </div>

                                    {/* Testimony Type */}
                                    <fieldset>
                                        <legend className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('testimonialType')}</legend>
                                        <div className="flex gap-4">
                                            <div className="flex items-center">
                                                <input id="text" name="testimonyType" type="radio" value="text" checked={testimonyType === 'text'} onChange={() => setTestimonyType('text')} className="focus:ring-soft-gold h-4 w-4 text-soft-gold border-gray-300" />
                                                <label htmlFor="text" className="ml-2 block text-sm text-gray-900 dark:text-gray-100">{t('written')}</label>
                                            </div>
                                            <div className="flex items-center">
                                                <input id="video" name="testimonyType" type="radio" value="video" checked={testimonyType === 'video'} onChange={() => setTestimonyType('video')} className="focus:ring-soft-gold h-4 w-4 text-soft-gold border-gray-300" />
                                                <label htmlFor="video" className="ml-2 block text-sm text-gray-900 dark:text-gray-100">{t('video')}</label>
                                            </div>
                                        </div>
                                    </fieldset>
                                    
                                    {/* Conditional Inputs */}
                                    {testimonyType === 'text' ? (
                                        <div>
                                            <label htmlFor="textContent" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('yourTestimony')}*</label>
                                            <textarea id="textContent" rows={6} value={textContent} onChange={e => setTextContent(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold"></textarea>
                                        </div>
                                    ) : (
                                        <div className="p-4 border border-dashed border-gray-300 dark:border-gray-600 rounded-md space-y-4">
                                            <div>
                                                <label htmlFor="videoLink" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('videoLink')} (YouTube, Vimeo, etc.)</label>
                                                <input type="url" id="videoLink" value={videoLink} onChange={e => setVideoLink(e.target.value)} placeholder="https://" className="mt-1 block w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-soft-gold focus:border-soft-gold" />
                                            </div>
                                            <div className="relative flex items-center">
                                                <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                                                <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400">o</span>
                                                <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                                            </div>
                                            <div>
                                                <label htmlFor="videoFile" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('uploadVideo')}</label>
                                                <input type="file" id="videoFile" accept="video/*" onChange={e => setVideoFile(e.target.files ? e.target.files[0] : null)} className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-soft-gold/10 file:text-soft-gold hover:file:bg-soft-gold/20" />
                                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{t('maxFileSize')}</p>
                                            </div>
                                        </div>
                                    )}

                                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                                    
                                    <div className="text-center pt-4">
                                        <Button type="submit" size="lg" className="w-full md:w-auto" disabled={loading}>
                                            {loading ? 'Enviando...' : t('sendTestimony')}
                                        </Button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </Card>
                </div>
            </section>

            <section className="py-16 bg-light-bg dark:bg-dark-bg">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-12">
                        {mockTestimonials.length > 0 ? (
                            mockTestimonials.map(testimonial => (
                                <Card key={testimonial.id}>
                                    {testimonial.type === 'video' && testimonial.videoUrl && (
                                         <div className="aspect-video">
                                            <iframe 
                                                src={testimonial.videoUrl}
                                                title={`Testimonio de ${testimonial.author}`} 
                                                frameBorder="0" 
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                                allowFullScreen
                                                className="w-full h-full rounded-t-md"
                                            ></iframe>
                                        </div>
                                    )}
                                    <div className="p-8">
                                        <p className="text-gray-600 dark:text-gray-300 italic text-lg">"{testimonial.content}"</p>
                                        <p className="text-right mt-4 font-bold text-deep-blue dark:text-soft-gold">- {testimonial.author}</p>
                                        <p className="text-right text-sm text-gray-500 dark:text-gray-400">{testimonial.date}</p>
                                    </div>
                                </Card>
                            ))
                        ) : (
                            <Card>
                                <div className="text-center p-8">
                                    <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white">{t('noTestimonials')}</h3>
                                    <p className="mt-2 text-gray-600 dark:text-gray-300">{t('noTestimonialsMessage')}</p>
                                </div>
                             </Card>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Testimonials;