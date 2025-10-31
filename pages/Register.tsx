import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';
import { useTranslation } from '../hooks/useTranslation';

const Register = () => {
    const { t } = useTranslation();
    const { register, googleLogin } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres.");
            return;
        }
        setError('');
        setLoading(true);
        try {
            await register(name, email, password);
            navigate('/');
        } catch (err: any) {
            if (err.code === 'auth/email-already-in-use') {
                setError('Este correo electrónico ya está en uso.');
            } else {
                setError('Error al registrar. Por favor, inténtelo de nuevo.');
            }
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    
    const handleGoogleLogin = async () => {
        setError('');
        setLoading(true);
        try {
            await googleLogin();
            navigate('/');
        } catch (err: any) {
             setError('Error al registrarse con Google.');
             console.error(err);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 fade-in">
            <div className="max-w-md w-full space-y-8 bg-white dark:bg-dark-card p-10 rounded-xl shadow-2xl">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-deep-blue dark:text-white font-serif">{t('createAccount')}</h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleRegister}>
                    <div className="rounded-md shadow-sm -space-y-px">
                         <div>
                            <label htmlFor="full-name" className="sr-only">{t('fullName')}</label>
                            <input
                                id="full-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-gray-900 dark:text-white bg-white dark:bg-gray-700 rounded-t-md focus:outline-none focus:ring-soft-gold focus:border-soft-gold focus:z-10 sm:text-sm"
                                placeholder={t('fullName')}
                            />
                        </div>
                        <div>
                            <label htmlFor="email-address" className="sr-only">{t('email')}</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-gray-900 dark:text-white bg-white dark:bg-gray-700 focus:outline-none focus:ring-soft-gold focus:border-soft-gold focus:z-10 sm:text-sm"
                                placeholder={t('email')}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">{t('password')}</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 placeholder-gray-500 text-gray-900 dark:text-white bg-white dark:bg-gray-700 rounded-b-md focus:outline-none focus:ring-soft-gold focus:border-soft-gold focus:z-10 sm:text-sm"
                                placeholder={t('password')}
                            />
                        </div>
                    </div>

                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                    <div>
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Creando cuenta...' : t('createAccount')}
                        </Button>
                    </div>
                </form>
                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white dark:bg-dark-card text-gray-500 dark:text-gray-400">O</span>
                    </div>
                </div>
                <div>
                     <Button variant="outline" className="w-full" onClick={handleGoogleLogin} disabled={loading}>
                        {t('registerWithGoogle')}
                    </Button>
                </div>
                <div className="text-sm text-center">
                    <Link to="/login" className="font-medium text-soft-gold hover:text-yellow-500">
                        {t('alreadyHaveAccount')} {t('login')}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;