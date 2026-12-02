import type { Project } from './types';

export const projects: Project[] = [
    {
        id: 1,
        slug: 'fintrack',
        title: 'FinTrack',
        category: 'App móvil y web',
        preview: 'mobile',
        shortDescription:
            'Aplicación para gestionar finanzas personales, deudas y presupuestos.',
        description:
            'FinTrack es un proyecto orientado a la gestión de finanzas personales. ' +
            'Su objetivo es facilitar la organización de deudas, gastos y presupuestos ' +
            'desde una experiencia accesible en distintas plataformas.',
        technologies: [
            'React Native',
            'Expo',
            'TypeScript',
            'Java',
            'Spring Boot',
            'PostgreSQL',
        ],
    },
    {
        id: 2,
        slug: 'portfolio-jose-astorga',
        title: 'Portfolio José Astorga',
        category: 'Sitio personal y API',
        preview: 'web',
        shortDescription:
            'Portfolio profesional desarrollado con React Native, Expo y Spring Boot.',
        description:
            'Este portafolio reúne mi presentación profesional y mis proyectos de software. ' +
            'El frontend se construye con React Native, Expo y TypeScript, organizando ' +
            'la interfaz en componentes reutilizables y funcionalidades. ' +
            'El backend utiliza Java, Spring Boot y PostgreSQL.',
        technologies: [
            'React Native',
            'Expo',
            'TypeScript',
            'Java',
            'Spring Boot',
            'PostgreSQL',
        ],
    },
];