import React from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Bank, QrCode, CreditCard, TitheIcon, OfferingIcon } from '../components/icons/Icons';

const Participate = () => {

    const handleScroll = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const givingOptions = [
        { 
            title: "Diezmo mensual", 
            description: "Dedica el 10 % de tus ingresos según la Palabra de Dios y fortalece nuestras actividades espirituales.", 
            icon: <TitheIcon className="h-12 w-12 text-soft-gold mx-auto mb-4" />,
            buttonText: "Contribuir",
            targetId: "payment-details"
        },
        { 
            title: "Ofrenda voluntaria", 
            description: "Una donación adicional según tu corazón para misiones, ayuda social u otros proyectos.", 
            icon: <OfferingIcon className="h-12 w-12 text-soft-gold mx-auto mb-4" />,
            buttonText: "Enviar ahora",
            targetId: "payment-details"
        },
        { 
            title: "Transferencia / Yape / Plin", 
            description: "Método directo y digital. Usa nuestra cuenta bancaria o apps móviles para donar fácil y seguro.", 
            icon: <Bank className="h-12 w-12 text-soft-gold mx-auto mb-4" />,
            buttonText: "Ver datos",
            targetId: "payment-details"
        },
        { 
            title: "Donación en línea", 
            description: "Realiza tu donación mediante PayPal, tarjeta de crédito o débito. Seguro y rápido.", 
            icon: <CreditCard className="h-12 w-12 text-soft-gold mx-auto mb-4" />,
            buttonText: "Hacer donación",
            targetId: "payment-details"
        },
    ];

    return (
        <div className="fade-in">
            <header className="bg-deep-blue text-white py-20 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl font-serif font-bold">Diezmos, Ofrendas y Donaciones</h1>
                    <p className="mt-4 text-lg text-gray-300">"Cada uno dé como propuso en su corazón: no con tristeza, ni por necesidad, porque Dios ama al dador alegre." - 2 Corintios 9:7</p>
                </div>
            </header>

            {/* Visual Guide Section */}
            <section className="py-16 px-5 bg-light-bg dark:bg-dark-bg">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-center text-deep-blue dark:text-white text-4xl font-serif font-bold mb-5">
                        Maneras de dar y bendecir
                    </h2>
                    <p className="text-center text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto">
                        A través de tu generosidad, juntos extendemos el Reino de Dios en Piura. Escoge la forma que mejor se adapte a ti y participa en nuestra misión de fe, esperanza y amor.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {givingOptions.map(option => (
                           <Card key={option.title} className="text-center p-6 items-center">
                               {option.icon}
                               <h3 className="text-xl font-bold font-serif text-deep-blue dark:text-white mb-2">{option.title}</h3>
                               <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 flex-grow">{option.description}</p>
                               <Button variant="primary" onClick={() => handleScroll(option.targetId)}>
                                   {option.buttonText}
                               </Button>
                           </Card>
                        ))}
                    </div>
                    <p className="text-center mt-10 text-gray-600 dark:text-gray-300 italic">
                        “Cada uno dé como propuso en su corazón, no con tristeza ni por necesidad; porque Dios ama al dador alegre.” – 2 Corintios 9:7
                    </p>
                     <p className="text-center mt-5 text-gray-500 dark:text-gray-400 text-xs">
                        Los fondos se destinan al mantenimiento del culto, evangelismo, crecimiento de la congregación y ayuda comunitaria.
                    </p>
                </div>
            </section>

            {/* Payment Details Section */}
            <section id="payment-details" className="py-16 scroll-mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-serif font-bold text-deep-blue dark:text-white">Detalles para tu Contribución</h2>
                        <p className="mt-2 text-lg text-gray-600 dark:text-gray-300">Tu generosidad nos permite extender el Reino de Dios en Piura y más allá.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Bank Transfer */}
                        <Card>
                            <div className="flex items-center mb-4">
                                <Bank className="h-8 w-8 text-soft-gold mr-3" />
                                <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white">Transferencia Bancaria</h3>
                            </div>
                            <div className="space-y-3 text-gray-600 dark:text-gray-300">
                                <p>
                                    <strong className="block text-gray-800 dark:text-white">BCP Ahorros Soles:</strong>
                                    123-4567890-0-00
                                </p>
                                <p>
                                    <strong className="block text-gray-800 dark:text-white">CCI:</strong>
                                    00212300456789000099
                                </p>
                                <p>
                                    <strong className="block text-gray-800 dark:text-white">Titular:</strong>
                                    Asamblea de Dios en el Perú - Piura
                                </p>
                            </div>
                        </Card>

                        {/* QR Payments */}
                        <Card>
                            <div className="flex items-center mb-4">
                                <QrCode className="h-8 w-8 text-soft-gold mr-3" />
                                <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white">Pagos con QR</h3>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-center">
                                <div>
                                    <h4 className="font-bold mb-2">YAPE</h4>
                                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=YapeDonacionADPiura" alt="QR Yape" className="mx-auto rounded-lg" />
                                </div>
                                <div>
                                    <h4 className="font-bold mb-2">PLIN</h4>
                                     <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=PlinDonacionADPiura" alt="QR Plin" className="mx-auto rounded-lg" />
                                </div>
                            </div>
                            <p className="text-center mt-4 text-sm text-gray-500 dark:text-gray-400">Escanea el código QR desde tu app para donar.</p>
                        </Card>

                        {/* PayPal */}
                        <Card>
                             <div className="flex items-center mb-4">
                                <CreditCard className="h-8 w-8 text-soft-gold mr-3" />
                                <h3 className="text-2xl font-serif font-bold text-deep-blue dark:text-white">PayPal / Tarjeta</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                Dona de forma segura utilizando tu cuenta de PayPal o cualquier tarjeta de crédito o débito.
                            </p>
                            <a href="#" target="_blank" rel="noopener noreferrer">
                                <Button size="lg" className="w-full">
                                    Donar con PayPal
                                </Button>
                            </a>
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Participate;