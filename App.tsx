import React, { Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { TranslationProvider } from './contexts/TranslationContext';
import { AuthProvider } from './contexts/AuthContext';
import { AdminProvider } from './contexts/AdminContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Spinner from './components/ui/Spinner';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Ministries = lazy(() => import('./pages/Ministries'));
const MinistryDetail = lazy(() => import('./pages/MinistryDetail'));
const Studies = lazy(() => import('./pages/Studies'));
const PrayerRequest = lazy(() => import('./pages/PrayerRequest'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Gallery = lazy(() => import('./pages/Gallery'));
const News = lazy(() => import('./pages/News'));
const Contact = lazy(() => import('./pages/Contact'));
const Participate = lazy(() => import('./pages/Participate'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));


function App() {
  return (
    <ThemeProvider>
      <TranslationProvider>
        <AuthProvider>
          <AdminProvider>
            <HashRouter>
              <div className="bg-light-bg dark:bg-dark-bg text-gray-800 dark:text-gray-200 min-h-screen flex flex-col font-sans transition-colors duration-300">
                <Navbar />
                <main className="flex-grow flex flex-col">
                  <Suspense fallback={<div className="flex-grow flex justify-center items-center"><Spinner /></div>}>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/quienes-somos" element={<About />} />
                      <Route path="/ministerios" element={<Ministries />} />
                      <Route path="/ministerios/:ministryId" element={<MinistryDetail />} />
                      <Route path="/estudios" element={<Studies />} />
                      <Route path="/oracion" element={<PrayerRequest />} />
                      <Route path="/participar" element={<Participate />} />
                      <Route path="/testimonios" element={<Testimonials />} />
                      <Route path="/galeria" element={<Gallery />} />
                      <Route path="/noticias" element={<News />} />
                      <Route path="/contacto" element={<Contact />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/registro" element={<Register />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                </main>
                <Footer />
              </div>
            </HashRouter>
          </AdminProvider>
        </AuthProvider>
      </TranslationProvider>
    </ThemeProvider>
  );
}

export default App;