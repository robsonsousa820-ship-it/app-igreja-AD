import React, { createContext, useState, ReactNode } from 'react';

const translations = {
  es: {
    // Navbar
    home: 'Inicio',
    about: 'Quiénes Somos',
    ministries: 'Ministerios',
    sermons: 'Estudios',
    prayer: 'Oración',
    testimonials: 'Testimonios',
    gallery: 'Galería',
    news: 'Noticias',
    contact: 'Contacto',
    visitUs: 'Visítanos',
    participate: 'Participar',
    tithes: 'Diezmos',
    offerings: 'Ofrendas',
    donations: 'Donaciones',
    // Home
    verseOfTheDay: 'Versículo del Día',
    weeklySchedule: 'Agenda Semanal',
    featuredEvents: 'Eventos Destacados',
    prayerRequests: 'Pedidos de Oración',
    bibleStudies: 'Estudios Bíblicos',
    // Contact
    contactUs: 'Contáctanos',
    address: 'Dirección',
    ourLocation: 'Nuestra Ubicación',
    socialMedia: 'Redes Sociales',
    // Prayer Request
    sendPrayerRequest: 'Envía tu Pedido de Oración',
    name: 'Nombre',
    email: 'Correo Electrónico',
    request: 'Pedido',
    send: 'Enviar',
    prayerRequestSent: '¡Tu pedido de oración ha sido enviado! Estaremos orando por ti.',
    prayerRequestError: 'Ocurrió un error al enviar tu pedido. Por favor, inténtalo de nuevo.',
    // Testimonials
    shareYourTestimony: 'Comparte tu Testimonio',
    phoneOptional: 'Teléfono (Opcional)',
    yourTestimony: 'Tu Testimonio',
    sendTestimony: 'Enviar Testimonio',
    testimonialSent: '¡Gracias! Tu testimonio ha sido enviado para revisión.',
    testimonialError: 'Ocurrió un error al enviar tu testimonio. Por favor, inténtalo de nuevo.',
    noTestimonials: 'No Hay Testimonios',
    noTestimonialsMessage: 'Aún no se han compartido testimonios. ¡Sé el primero en compartir tu historia!',
    testimonialType: 'Tipo de Testimonio',
    written: 'Escrito',
    video: 'Video',
    videoLink: 'Enlace del Video',
    uploadVideo: 'Subir Video',
    maxFileSize: 'Tamaño máximo del archivo: 50MB',
    // Auth
    login: 'Iniciar Sesión',
    logout: 'Cerrar Sesión',
    password: 'Contraseña',
    googleLogin: 'Iniciar Sesión con Google',
    dontHaveAccount: '¿No tienes una cuenta?',
    register: 'Regístrate',
    createAccount: 'Crear Cuenta',
    fullName: 'Nombre Completo',
    registerWithGoogle: 'Registrarse con Google',
    alreadyHaveAccount: '¿Ya tienes una cuenta?',
    // Ministry Detail
    participateFormTitle: '¡Quiero Participar!',
    participateFormSubtitle: 'Déjanos tus datos y nos pondremos en contacto contigo.',
    phone: 'Teléfono',
    whatsappOptional: 'WhatsApp (Opcional)',
    sendInterest: 'Enviar mi Interés',
    sending: 'Enviando...',
    interestSent: '¡Interés Registrado!',
    interestSentMessage: 'Gracias por tu interés. Muy pronto un líder del ministerio se pondrá en contacto contigo.',
    fillAllFieldsError: 'Por favor, completa todos los campos requeridos (*).',
    // Notifications
    notifications: 'Notificaciones',
    noNewNotifications: 'No hay notificaciones nuevas.',
    markAllAsRead: 'Marcar todo como leído',
    // About
    liderazgoPastoral: 'Liderazgo Pastoral',
    // Admin
    adminMode: 'Modo Admin',
    edit: 'Editar',
    delete: 'Eliminar',
    save: 'Guardar',
    cancel: 'Cancelar',
    add: 'Añadir',
    addLeader: 'Añadir Líder',
    editLeader: 'Editar Líder',
    confirmDelete: '¿Estás seguro de que quieres eliminar a',
    image: 'Imagen',
    uploadImage: 'Subir Imagen',
    role: 'Rol',
    bio: 'Biografía',
  },
  pt: {
    // Navbar
    home: 'Início',
    about: 'Quem Somos',
    ministries: 'Ministérios',
    sermons: 'Estudos',
    prayer: 'Oração',
    testimonials: 'Testemunhos',
    gallery: 'Galeria',
    news: 'Notícias',
    contact: 'Contato',
    visitUs: 'Visite-nos',
    participate: 'Participar',
    tithes: 'Dízimos',
    offerings: 'Ofertas',
    donations: 'Doações',
    // Home
    verseOfTheDay: 'Versículo do Dia',
    weeklySchedule: 'Agenda Semanal',
    featuredEvents: 'Eventos em Destaque',
    prayerRequests: 'Pedidos de Oração',
    bibleStudies: 'Estudos Bíblicos',
    // Contact
    contactUs: 'Contate-nos',
    address: 'Endereço',
    ourLocation: 'Nossa Localização',
    socialMedia: 'Redes Sociais',
    // Prayer Request
    sendPrayerRequest: 'Envie seu Pedido de Oração',
    name: 'Nome',
    email: 'E-mail',
    request: 'Pedido',
    send: 'Enviar',
    prayerRequestSent: 'Seu pedido de oração foi enviado! Estaremos orando por você.',
    prayerRequestError: 'Ocorreu um erro ao enviar seu pedido. Por favor, tente novamente.',
    // Testimonials
    shareYourTestimony: 'Compartilhe seu Testemunho',
    phoneOptional: 'Telefone (Opcional)',
    yourTestimony: 'Seu Testemunho',
    sendTestimony: 'Enviar Testemunho',
    testimonialSent: 'Obrigado! Seu testemunho foi enviado para revisão.',
    testimonialError: 'Ocorreu um erro ao enviar seu testemunho. Por favor, tente novamente.',
    noTestimonials: 'Não Há Testemunhos',
    noTestimonialsMessage: 'Nenhum testemunho foi compartilhado ainda. Seja o primeiro a compartilhar sua história!',
    testimonialType: 'Tipo de Testemunho',
    written: 'Escrito',
    video: 'Vídeo',
    videoLink: 'Link do Vídeo',
    uploadVideo: 'Carregar Vídeo',
    maxFileSize: 'Tamanho máximo do arquivo: 50MB',
    // Auth
    login: 'Entrar',
    logout: 'Sair',
    password: 'Senha',
    googleLogin: 'Entrar com Google',
    dontHaveAccount: 'Não tem uma conta?',
    register: 'Registre-se',
    createAccount: 'Criar Conta',
    fullName: 'Nome Completo',
    registerWithGoogle: 'Registrar com Google',
    alreadyHaveAccount: 'Já tem uma conta?',
    // Ministry Detail
    participateFormTitle: 'Quero Participar!',
    participateFormSubtitle: 'Deixe seus dados e entraremos em contato com você.',
    phone: 'Telefone',
    whatsappOptional: 'WhatsApp (Opcional)',
    sendInterest: 'Enviar meu Interesse',
    sending: 'Enviando...',
    interestSent: 'Interesse Registrado!',
    interestSentMessage: 'Obrigado pelo seu interesse. Em breve, um líder do ministério entrará em contato com você.',
    fillAllFieldsError: 'Por favor, preencha todos os campos obrigatórios (*).',
    // Notifications
    notifications: 'Notificações',
    noNewNotifications: 'Nenhuma notificação nova.',
    markAllAsRead: 'Marcar tudo como lido',
    // About
    liderazgoPastoral: 'Liderança Pastoral',
    // Admin
    adminMode: 'Modo Admin',
    edit: 'Editar',
    delete: 'Excluir',
    save: 'Salvar',
    cancel: 'Cancelar',
    add: 'Adicionar',
    addLeader: 'Adicionar Líder',
    editLeader: 'Editar Líder',
    confirmDelete: 'Você tem certeza que quer excluir',
    image: 'Imagem',
    uploadImage: 'Carregar Imagem',
    role: 'Função',
    bio: 'Biografia',
  },
};

type Language = 'es' | 'pt';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations.es) => string;
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

interface TranslationProviderProps {
  children: ReactNode;
}

export const TranslationProvider: React.FC<TranslationProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');

  const t = (key: keyof typeof translations.es) => {
    return translations[language][key] || translations['es'][key];
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
};