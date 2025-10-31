
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 fade-in">
            <h1 className="text-6xl font-bold text-soft-gold">404</h1>
            <h2 className="text-3xl font-serif mt-4 text-deep-blue dark:text-white">Página No Encontrada</h2>
            <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">Lo sentimos, la página que buscas no existe o ha sido movida.</p>
            <Button to="/" variant="primary" className="mt-8">
                Volver al Inicio
            </Button>
        </div>
    );
};

export default NotFound;
