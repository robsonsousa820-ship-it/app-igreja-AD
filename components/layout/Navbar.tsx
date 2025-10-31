import React, { useState, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { useTranslation } from '../../hooks/useTranslation';
import { useAuth } from '../../hooks/useAuth';
import { useAdmin } from '../../hooks/useAdmin';
import { Sun, Moon, Globe, Menu, X, Dove, Bell, User, LogOut } from '../icons/Icons';
import { mockNotifications } from '../../data/mock';
import { Notification } from '../../types';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  
  const { theme, toggleTheme } = useTheme();
  const { t, language, setLanguage } = useTranslation();
  const { user, isAdmin, logout } = useAuth();
  const { isAdminMode, toggleAdminMode } = useAdmin();

  const unreadCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

  const handleMarkAllAsRead = () => {
    setNotifications(currentNotifications => 
        currentNotifications.map(n => ({ ...n, read: true }))
    );
  };

  const handleLogout = async () => {
    await logout();
    setProfileOpen(false);
    setIsOpen(false);
  };

  const navLinks = [
    { name: t('home'), path: '/' },
    { name: t('about'), path: '/quienes-somos' },
    { name: t('ministries'), path: '/ministerios' },
    { name: t('sermons'), path: '/estudios' },
    { name: t('testimonials'), path: '/testimonios' },
    { name: t('gallery'), path: '/galeria' },
    { name: t('news'), path: '/noticias' },
    { name: t('contact'), path: '/contacto' },
  ];

  const participateLinks = [
      { name: t('tithes'), path: '/participar' },
      { name: 'offerings', path: '/participar' },
      { name: 'donations', path: '/participar' },
  ];

  return (
    <nav className="bg-white/80 dark:bg-deep-blue/80 backdrop-blur-lg shadow-md sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0 flex items-center gap-2 text-deep-blue dark:text-white">
              <Dove className="h-8 w-8 text-soft-gold" />
              <span className="font-serif font-bold text-xl">AD Piura</span>
            </NavLink>
          </div>
          <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? 'bg-soft-gold text-white'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-deep-blue/10 dark:hover:bg-white/10'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              {/* Participate Dropdown */}
              <div className="relative group">
                <span className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-deep-blue/10 dark:hover:bg-white/10 cursor-pointer flex items-center">
                    {t('participate')}
                    <svg className="w-4 h-4 ml-1 transform transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </span>
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-card rounded-md shadow-lg py-1 opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-200 ease-in-out transform origin-top-right z-10">
                    {participateLinks.map(link => (
                         <NavLink key={link.name} to={link.path} className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">{t(link.name as any)}</NavLink>
                    ))}
                </div>
              </div>
          </div>
          <div className="flex items-center">
            <div className="relative hidden md:block">
                <button onClick={() => setNotificationsOpen(prev => !prev)} className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-deep-blue/10 dark:hover:bg-white/10 relative">
                    <Bell className="h-6 w-6" />
                    {unreadCount > 0 && (
                        <span className="absolute top-1 right-1 block h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white dark:ring-deep-blue"></span>
                    )}
                </button>

                {notificationsOpen && (
                     <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-dark-card rounded-md shadow-lg transition-all duration-200 ease-in-out transform origin-top-right z-20 border dark:border-gray-700">
                        <div className="px-4 py-2 flex justify-between items-center border-b dark:border-gray-700">
                            <h3 className="font-semibold text-gray-800 dark:text-white">{t('notifications')}</h3>
                            {unreadCount > 0 && (
                                 <button onClick={handleMarkAllAsRead} className="text-xs text-soft-gold hover:underline focus:outline-none">
                                    {t('markAllAsRead')}
                                </button>
                            )}
                        </div>
                        <div className="max-h-80 overflow-y-auto">
                            {notifications.length > 0 ? (
                                notifications.map(notification => (
                                    <NavLink 
                                        key={notification.id} 
                                        to={notification.link}
                                        onClick={() => {
                                            setNotifications(prev => prev.map(n => n.id === notification.id ? {...n, read: true} : n));
                                            setNotificationsOpen(false);
                                        }}
                                        className="block px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 border-b dark:border-gray-700 last:border-b-0"
                                    >
                                        <p className={`font-semibold text-sm ${!notification.read ? 'text-deep-blue dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{notification.title}</p>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notification.date}</p>
                                    </NavLink>
                                ))
                            ) : (
                                <p className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400 text-center">{t('noNewNotifications')}</p>
                            )}
                        </div>
                    </div>
                )}
            </div>
            
            <div className="relative hidden md:block group">
                <button className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-deep-blue/10 dark:hover:bg-white/10">
                    <Globe className="h-6 w-6" />
                </button>
                <div className="absolute right-0 mt-2 w-24 bg-white dark:bg-dark-card rounded-md shadow-lg py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <button onClick={() => setLanguage('es')} className={`block px-4 py-2 text-sm w-full text-left ${language === 'es' ? 'text-soft-gold' : 'text-gray-700 dark:text-gray-200'}`}>ES</button>
                    <button onClick={() => setLanguage('pt')} className={`block px-4 py-2 text-sm w-full text-left ${language === 'pt' ? 'text-soft-gold' : 'text-gray-700 dark:text-gray-200'}`}>PT</button>
                </div>
            </div>

            <button onClick={toggleTheme} className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-deep-blue/10 dark:hover:bg-white/10 ml-2">
              {theme === 'light' ? <Moon className="h-6 w-6" /> : <Sun className="h-6 w-6" />}
            </button>

            {/* Auth Section */}
            <div className="hidden md:block ml-2">
              {user ? (
                <div className="relative">
                  <button onClick={() => setProfileOpen(prev => !prev)} className="flex items-center space-x-2 p-2 rounded-full hover:bg-deep-blue/10 dark:hover:bg-white/10">
                    <User className="h-6 w-6 text-gray-700 dark:text-gray-300" /> 
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden lg:block">{user.displayName || user.email}</span>
                  </button>
                  {profileOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-dark-card rounded-md shadow-lg py-1 z-20 border dark:border-gray-700">
                      {isAdmin && (
                        <div className="px-4 py-3 flex items-center justify-between border-b dark:border-gray-700">
                          <label htmlFor="admin-toggle" className="text-sm font-medium text-gray-700 dark:text-gray-200 cursor-pointer">{t('adminMode')}</label>
                          <div className="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                            <input type="checkbox" name="admin-toggle" id="admin-toggle" checked={isAdminMode} onChange={toggleAdminMode} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                            <label htmlFor="admin-toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 dark:bg-gray-600 cursor-pointer"></label>
                          </div>
                        </div>
                      )}
                      <button onClick={handleLogout} className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                        <LogOut className="h-4 w-4" />
                        <span>{t('logout')}</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink to="/login" className="px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 text-gray-700 dark:text-gray-300 hover:bg-deep-blue/10 dark:hover:bg-white/10">
                  {t('login')}
                </NavLink>
              )}
            </div>

            <div className="md:hidden ml-2">
              <button onClick={() => setIsOpen(!isOpen)} className="p-2 rounded-md text-gray-700 dark:text-gray-300">
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive ? 'bg-soft-gold text-white' : 'text-gray-700 dark:text-gray-300 hover:bg-deep-blue/10 dark:hover:bg-white/10'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
             <p className="px-3 pt-2 pb-1 text-sm font-semibold text-gray-500 dark:text-gray-400">{t('participate')}</p>
             {participateLinks.map(link => (
                <NavLink key={link.name} to={link.path} onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-deep-blue/10 dark:hover:bg-white/10">{t(link.name as any)}</NavLink>
             ))}
             <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
             <div className="flex justify-start px-3 py-2">
                <button onClick={() => { setLanguage('es'); setIsOpen(false); }} className={`px-3 py-2 rounded-md text-sm font-medium ${language === 'es' ? 'text-soft-gold' : 'text-gray-700 dark:text-gray-300'}`}>Español</button>
                <button onClick={() => { setLanguage('pt'); setIsOpen(false); }} className={`px-3 py-2 rounded-md text-sm font-medium ${language === 'pt' ? 'text-soft-gold' : 'text-gray-700 dark:text-gray-300'}`}>Português</button>
             </div>
             <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
              {user ? (
                <div className="px-2 pt-2">
                  <div className="flex items-center gap-2 px-3 py-2">
                    <User className="h-6 w-6 text-gray-700 dark:text-gray-300" />
                    <span className="text-base font-medium text-gray-700 dark:text-gray-300">{user.displayName || user.email}</span>
                  </div>
                   {isAdmin && (
                    <div className="px-3 py-3 flex items-center justify-between">
                      <label htmlFor="admin-toggle-mobile" className="text-base font-medium text-gray-700 dark:text-gray-300 cursor-pointer">{t('adminMode')}</label>
                      <div className="relative inline-block w-10 align-middle select-none transition duration-200 ease-in">
                          <input type="checkbox" name="admin-toggle-mobile" id="admin-toggle-mobile" checked={isAdminMode} onChange={toggleAdminMode} className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
                          <label htmlFor="admin-toggle-mobile" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 dark:bg-gray-600 cursor-pointer"></label>
                      </div>
                    </div>
                  )}
                  <button onClick={handleLogout} className="mt-2 block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-deep-blue/10 dark:hover:bg-white/10">
                    {t('logout')}
                  </button>
                </div>
              ) : (
                <NavLink to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-deep-blue/10 dark:hover:bg-white/10">
                  {t('login')}
                </NavLink>
              )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;