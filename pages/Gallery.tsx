import React, { useState } from 'react';
import { mockGallery } from '../data/mock';
import { GalleryMedia } from '../types';

// Define Modal component here to avoid circular dependencies and keep it scoped
const Modal: React.FC<{ media: GalleryMedia | null, onClose: () => void }> = ({ media, onClose }) => {
    if (!media) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" onClick={onClose}>
            <div className="bg-white dark:bg-dark-card p-4 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
                <img src={media.src} alt={media.title} className="w-full h-auto rounded-md" />
                <h3 className="text-center text-xl font-bold mt-4 text-deep-blue dark:text-white">{media.title}</h3>
                <button onClick={onClose} className="absolute top-4 right-4 text-white text-3xl">&times;</button>
            </div>
        </div>
    );
};


const Gallery = () => {
    const [selectedMedia, setSelectedMedia] = useState<GalleryMedia | null>(null);

    return (
        <div className="fade-in">
            <header className="bg-deep-blue text-white py-20 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl font-serif font-bold">Galería Multimedia</h1>
                    <p className="mt-4 text-lg text-gray-300">Reviviendo momentos de fe, comunión y alegría.</p>
                </div>
            </header>

            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {mockGallery.map(media => (
                            <div key={media.id} className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg aspect-square" onClick={() => setSelectedMedia(media)}>
                                <img src={media.thumbnail} alt={media.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                                    <p className="text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center px-2">{media.title}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            <Modal media={selectedMedia} onClose={() => setSelectedMedia(null)} />
        </div>
    );
};

export default Gallery;