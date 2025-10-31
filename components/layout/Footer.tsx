
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Twitter, Dove } from '../icons/Icons';
import { useTranslation } from '../../hooks/useTranslation';

const Footer = () => {
    const { t } = useTranslation();
    const navLinks = [
      { name: t('home'), path: '/' },
      { name: t('about'), path: '/quienes-somos' },
      { name: t('sermons'), path: '/estudios' },
      { name: t('participate'), path: '/participar'},
      { name: t('contact'), path: '/contacto' },
    ];
  
    return (
    <footer className="bg-deep-blue text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-1">
                <div className="flex items-center gap-3">
                    <Dove className="h-10 w-10 text-soft-gold" />
                    <span className="font-serif text-2xl font-bold">AD Piura</span>
                </div>
                <p className="mt-4 text-gray-300 text-sm">
                Comunicando fe, esperanza y comunidad.
                </p>
            </div>

            <div>
                <h3 className="text-sm font-semibold text-soft-gold tracking-wider uppercase">{t('ourLocation')}</h3>
                <ul className="mt-4 space-y-2 text-sm text-gray-300">
                    <li>Av. Grau 123, Piura, Perú</li>
                    <li>info@adpiura.org</li>
                    <li>+51 987 654 321</li>
                </ul>
            </div>
            
            <div>
                <h3 className="text-sm font-semibold text-soft-gold tracking-wider uppercase">Navegación</h3>
                <ul className="mt-4 space-y-2">
                {navLinks.map(link => (
                    <li key={link.name}>
                        <NavLink to={link.path} className="text-sm text-gray-300 hover:text-soft-gold transition-colors">{link.name}</NavLink>
                    </li>
                ))}
                </ul>
            </div>

            <div>
                <h3 className="text-sm font-semibold text-soft-gold tracking-wider uppercase">{t('socialMedia')}</h3>
                 <div className="flex space-x-4 mt-4">
                    <a href="#" className="text-gray-300 hover:text-soft-gold"><Facebook className="h-6 w-6" /></a>
                    <a href="#" className="text-gray-300 hover:text-soft-gold"><Instagram className="h-6 w-6" /></a>
                    <a href="#" className="text-gray-300 hover:text-soft-gold"><Youtube className="h-6 w-6" /></a>
                    <a href="#" className="text-gray-300 hover:text-soft-gold"><Twitter className="h-6 w-6" /></a>
                </div>
            </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Asamblea de Dios en el Perú - Piura. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;