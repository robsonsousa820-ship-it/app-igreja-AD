import { Study, Event, Leader, Ministry, Testimonial, GalleryMedia, Notification } from '../types';

export const mockStudies: Study[] = [
  { id: '1', type: 'video', title: 'La Fe que Mueve Montañas', author: 'Pastor Juan Pérez', date: '2023-10-15', youtubeId: 'dQw4w9WgXcQ', topic: 'Fe', pdfUrl: '#' },
  { id: '2', type: 'video', title: 'El Poder del Perdón', author: 'Pastor Juan Pérez', date: '2023-10-08', youtubeId: '3tmd-ClpJxA', topic: 'Perdón' },
  { id: '3', type: 'text', title: 'Reflexiones sobre Proverbios', author: 'Líder de Jóvenes', date: '2023-10-01', content: 'Los Proverbios nos ofrecen una sabiduría atemporal que puede guiar nuestras vidas diarias. En el capítulo 3, se nos insta a confiar en el Señor con todo nuestro corazón y no apoyarnos en nuestra propia prudencia. Esta es una lección fundamental en nuestro caminar de fe. Reconocer a Dios en todos nuestros caminos significa buscar su voluntad en las decisiones grandes y pequeñas, desde nuestra carrera hasta nuestras relaciones interpersonales...', topic: 'Sabiduría', pdfUrl: '#', imageUrl: 'https://picsum.photos/seed/study3/600/400' },
  { id: '4', type: 'video', title: 'Viviendo en Comunidad', author: 'Líder de Jóvenes', date: '2023-09-25', youtubeId: 'n4RjJKxsamQ', topic: 'Comunidad', pdfUrl: '#' },
  { id: '5', type: 'text', title: 'El Fruto del Espíritu', author: 'María García', date: '2023-09-18', content: 'Gálatas 5:22-23 nos presenta una hermosa imagen de cómo se ve una vida transformada por Cristo: amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza. Estos no son rasgos que podamos producir por nuestra propia fuerza, sino el resultado de rendirnos al Espíritu Santo. Cada día tenemos la oportunidad de cultivar este fruto, permitiendo que Dios trabaje en nosotros para reflejar más de su carácter al mundo...', topic: 'Vida Cristiana', imageUrl: 'https://picsum.photos/seed/study5/600/400' },
];

export const mockEvents: Event[] = [
  { id: '1', title: 'Noche de Adoración', date: '25 de Octubre, 19:00', description: 'Una noche especial para alabar y adorar a Dios juntos.', imageUrl: 'https://picsum.photos/seed/event1/600/400', category: 'Adoración' },
  { id: '2', title: 'Campaña Evangelística', date: '10-12 de Noviembre', description: 'Tres días de poder y milagros. Invita a un amigo.', imageUrl: 'https://picsum.photos/seed/event2/600/400', category: 'Evangelismo' },
];

export const mockLeaders: Leader[] = [
    { id: '1', name: 'Juan Pérez', role: 'Pastor Principal', bio: 'Dedicado a la enseñanza de la Palabra y al cuidado de la congregación.', imageUrl: 'https://picsum.photos/seed/leader1/400/400' },
    { id: '2', name: 'María Garcia', role: 'Líder de Ministerio de Mujeres', bio: 'Apasionada por empoderar a las mujeres en su caminar con Cristo.', imageUrl: 'https://picsum.photos/seed/leader2/400/400' },
    { id: '3', name: 'Carlos Rodriguez', role: 'Líder de Jóvenes', bio: 'Guiando a la nueva generación a un encuentro genuino con Dios.', imageUrl: 'https://picsum.photos/seed/leader3/400/400' },
    { id: '4', name: 'Ana Martinez', role: 'Líder de Ministerio de Niños', bio: 'Comprometida con sembrar la Palabra de Dios en los corazones de los más pequeños.', imageUrl: 'https://picsum.photos/seed/leader4/400/400' },
    { id: '5', name: 'Luis Fernandez', role: 'Líder de Misiones', bio: 'Con un corazón para alcanzar a los no alcanzados, tanto local como globalmente.', imageUrl: 'https://picsum.photos/seed/leader5/400/400' },
];

export const mockMinistries: Ministry[] = [
    { 
        id: '1', 
        name: 'Ministerio de Jóvenes', 
        description: 'Un espacio para que los jóvenes crezcan en fe y amistad.', 
        leader: 'Carlos Rodriguez', 
        leaderId: 3,
        imageUrl: 'https://picsum.photos/seed/ministry1/600/400',
        detailedDescription: 'El Ministerio de Jóvenes "Generación de Fuego" está diseñado para crear un ambiente dinámico y relevante donde los jóvenes de 13 a 25 años puedan encontrarse con Dios, construir amistades sólidas y descubrir su propósito en Cristo. Creemos en equipar a la próxima generación para que sea luz en su entorno.',
        schedule: [
            { day: 'Viernes', time: '8:00 PM', activity: 'Reunión General de Jóvenes' },
            { day: 'Domingo', time: '12:00 PM', activity: 'Clase de Escuela Dominical' },
        ],
        galleryImages: [
            'https://picsum.photos/seed/ministry1-gallery1/800/600',
            'https://picsum.photos/seed/ministry1-gallery2/800/600',
            'https://picsum.photos/seed/ministry1-gallery3/800/600',
        ]
    },
    { 
        id: '2', 
        name: 'Ministerio de Niños', 
        description: 'Enseñando la Biblia a los más pequeños de una manera divertida y creativa.', 
        leader: 'Ana Martinez',
        leaderId: 4, 
        imageUrl: 'https://picsum.photos/seed/ministry2/600/400',
        detailedDescription: 'Nuestro ministerio infantil, "Pequeños Tesoros", provee un lugar seguro, divertido y lleno del amor de Dios para niños de 3 a 12 años. A través de lecciones bíblicas interactivas, juegos, música y manualidades, buscamos sentar las bases de una fe que durará toda la vida.',
        schedule: [
            { day: 'Domingo', time: '10:00 AM', activity: 'Escuela Dominical para Niños' },
            { day: 'Miércoles', time: '7:30 PM', activity: 'Actividades y Clases Bíblicas' },
        ],
        galleryImages: [
            'https://picsum.photos/seed/ministry2-gallery1/800/600',
            'https://picsum.photos/seed/ministry2-gallery2/800/600',
            'https://picsum.photos/seed/ministry2-gallery3/800/600',
        ]
    },
    { 
        id: '3', 
        name: 'Ministerio de Mujeres', 
        description: 'Fortaleciendo lazos y edificando la vida de las mujeres de nuestra iglesia.', 
        leader: 'María Garcia',
        leaderId: 2,
        imageUrl: 'https://picsum.photos/seed/ministry3/600/400',
        detailedDescription: 'El Ministerio de Mujeres "Mujeres de Valor" busca unir a las mujeres de todas las edades y etapas de la vida para crecer juntas en su relación con Dios. Ofrecemos estudios bíblicos, eventos de compañerismo, retiros y oportunidades de servicio para fortalecer la fe y los lazos de amistad.',
        schedule: [
            { day: 'Primer Sábado del Mes', time: '4:00 PM', activity: 'Reunión Mensual' },
            { day: 'Jueves', time: '10:00 AM', activity: 'Estudio Bíblico y Oración' },
        ],
        galleryImages: [
            'https://picsum.photos/seed/ministry3-gallery1/800/600',
            'https://picsum.photos/seed/ministry3-gallery2/800/600',
            'https://picsum.photos/seed/ministry3-gallery3/800/600',
        ]
    },
    { 
        id: '4', 
        name: 'Misiones', 
        description: 'Llevando el evangelio más allá de nuestras fronteras.', 
        leader: 'Luis Fernandez',
        leaderId: 5,
        imageUrl: 'https://picsum.photos/seed/ministry4/600/400',
        detailedDescription: 'El Ministerio de Misiones está comprometido con cumplir la Gran Comisión. Apoyamos a misioneros en todo el mundo y organizamos viajes misioneros a corto plazo para llevar el mensaje de esperanza a otras culturas. También nos enfocamos en el evangelismo local, sirviendo a nuestra comunidad aquí en Piura.',
        schedule: [
            { day: 'Último Domingo del Mes', time: '5:00 PM', activity: 'Reunión de Intercesión Misionera' },
        ],
        galleryImages: [
            'https://picsum.photos/seed/ministry4-gallery1/800/600',
            'https://picsum.photos/seed/ministry4-gallery2/800/600',
            'https://picsum.photos/seed/ministry4-gallery3/800/600',
        ]
    },
    { 
        id: '5', 
        name: 'Grupos Familiares', 
        description: 'Comunidades pequeñas en los hogares para crecer en fe y compañerismo.', 
        leader: 'Varios', 
        imageUrl: 'https://picsum.photos/seed/ministry5/600/400',
        detailedDescription: 'Los Grupos Familiares son el corazón de nuestra comunidad. Son grupos pequeños que se reúnen en diferentes hogares durante la semana para estudiar la Biblia, orar, compartir la vida y apoyarse mutuamente. Es el lugar perfecto para conectar a un nivel más profundo y crecer junto a otros creyentes.',
        schedule: [
            { day: 'Varios días', time: 'Horarios flexibles', activity: 'Reuniones en hogares' },
        ],
        galleryImages: [
            'https://picsum.photos/seed/ministry5-gallery1/800/600',
            'https://picsum.photos/seed/ministry5-gallery2/800/600',
            'https://picsum.photos/seed/ministry5-gallery3/800/600',
        ]
    },
];

export const mockTestimonials: Testimonial[] = [
    { id: '1', author: 'Ana Sofía', date: '20 de Septiembre, 2023', content: 'Dios restauró mi familia de una manera que nunca imaginé. Su poder es real y su amor infinito. ¡Toda la gloria sea para Él!', type: 'text' },
    { id: '2', author: 'Marco Antonio', date: '15 de Agosto, 2023', content: 'Fui sanado de una enfermedad que los médicos no podían explicar. Jesús es mi sanador.', type: 'video', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
];

export const mockGallery: GalleryMedia[] = [
    { id: '1', type: 'image', src: 'https://picsum.photos/seed/gallery1/800/600', thumbnail: 'https://picsum.photos/seed/gallery1/400/300', title: 'Bautismos 2023' },
    { id: '2', type: 'image', src: 'https://picsum.photos/seed/gallery2/800/600', thumbnail: 'https://picsum.photos/seed/gallery2/400/300', title: 'Conferencia de Jóvenes' },
    { id: '3', type: 'image', src: 'https://picsum.photos/seed/gallery3/800/600', thumbnail: 'https://picsum.photos/seed/gallery3/400/300', title: 'Culto de Domingo' },
    { id: '4', type: 'image', src: 'https://picsum.photos/seed/gallery4/800/600', thumbnail: 'https://picsum.photos/seed/gallery4/400/300', title: 'Día del Niño' },
    { id: '5', type: 'image', src: 'https://picsum.photos/seed/gallery5/800/600', thumbnail: 'https://picsum.photos/seed/gallery5/400/300', title: 'Vigilia de Oración' },
    { id: '6', type: 'image', src: 'https://picsum.photos/seed/gallery6/800/600', thumbnail: 'https://picsum.photos/seed/gallery6/400/300', title: 'Aniversario de la Iglesia' },
];

export const mockNotifications: Notification[] = [
  { id: '1', title: 'Nueva Noche de Adoración Próximamente', date: 'Hace 2 días', read: false, link: '/noticias' },
  { id: '2', title: 'Inscríbete en la Campaña Evangelística', date: 'Hace 5 días', read: false, link: '/noticias' },
  { id: '3', title: 'Nuevo estudio sobre Proverbios disponible', date: 'Hace 1 semana', read: true, link: '/estudios' },
];