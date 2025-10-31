import React, { useState, useMemo } from 'react';
import Card from '../components/ui/Card';
// Fix: Module '"../data/mock"' has no exported member 'mockSermons'. Changed to 'mockStudies'.
import { mockStudies } from '../data/mock';
// Fix: Module '"../types"' has no exported member 'Sermon'. Changed to 'Study'.
import { Study } from '../types';

const Sermons = () => {
    // Fix: Use Study type and mockStudies data. Renamed variables for correctness.
    const [studies] = useState<Study[]>(mockStudies);
    const [filterTopic, setFilterTopic] = useState<string>('All');
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

    // Fix: Use mockStudies to derive topics.
    const topics = useMemo(() => ['All', ...new Set(mockStudies.map(s => s.topic))], []);
    
    // Fix: Renamed variables to reflect the data being used.
    const filteredAndSortedStudies = useMemo(() => {
        return studies
            .filter(study => filterTopic === 'All' || study.topic === filterTopic)
            .sort((a, b) => {
                const dateA = new Date(a.date).getTime();
                const dateB = new Date(b.date).getTime();
                return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
            });
    }, [studies, filterTopic, sortOrder]);

    return (
        <div className="fade-in">
            <header className="bg-deep-blue text-white py-20 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl font-serif font-bold">Estudios Bíblicos y Sermones</h1>
                    <p className="mt-4 text-lg text-gray-300">Alimento para el espíritu, palabra que transforma vidas.</p>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 p-4 bg-white dark:bg-dark-card rounded-lg shadow">
                    <div className="flex items-center gap-2">
                        <label htmlFor="topic" className="font-semibold">Filtrar por tema:</label>
                        <select id="topic" value={filterTopic} onChange={e => setFilterTopic(e.target.value)} className="bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2">
                            {topics.map(topic => <option key={topic} value={topic}>{topic}</option>)}
                        </select>
                    </div>
                    <div className="flex items-center gap-2">
                        <label htmlFor="sort" className="font-semibold">Ordenar por fecha:</label>
                        <select id="sort" value={sortOrder} onChange={e => setSortOrder(e.target.value as 'newest' | 'oldest')} className="bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2">
                            <option value="newest">Más recientes</option>
                            <option value="oldest">Más antiguos</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Fix: Iterate over filteredAndSortedStudies and use correct variable names. */}
                    {filteredAndSortedStudies.map(study => (
                        <Card key={study.id}>
                            {study.type === 'video' && study.youtubeId ? (
                                <div className="aspect-video mb-4">
                                    <iframe
                                        src={`https://www.youtube.com/embed/${study.youtubeId}`}
                                        title={study.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        className="w-full h-full rounded-md"
                                    ></iframe>
                                </div>
                            ) : null}
                            <span className="text-sm bg-soft-gold text-white px-2 py-1 rounded-full">{study.topic}</span>
                            <h3 className="text-xl font-bold font-serif text-deep-blue dark:text-white mt-3">{study.title}</h3>
                            {/* Fix: The Study type has an 'author' property, not 'preacher'. */}
                            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Por: {study.author}</p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">Fecha: {new Date(study.date).toLocaleDateString()}</p>
                            {study.pdfUrl && (
                                <a href={study.pdfUrl} target="_blank" rel="noopener noreferrer" className="text-soft-gold hover:underline mt-4 inline-block">
                                    Descargar material (PDF)
                                </a>
                            )}
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Sermons;
