import type { Project } from './types';

export const projects: Project[] = [
    {
        id: 1,
        slug: 'lucapp',
        title: 'Lucapp',
        category: 'App web y Android',
        preview: 'mobile',
        shortDescription:
            'Tu presupuesto mensual y tus compras en cuotas, en la web y en Android.',
        description:
            'Lucapp organiza el presupuesto mensual y las compras en cuotas. ' +
            'Anotas tu sueldo, tus cuentas fijas y tus compras en cuotas una sola vez, ' +
            'y la app las reparte en cada mes y te dice cuánto te queda. ' +
            'La web está hecha con React y la app Android con React Native y Expo, ' +
            'sobre una API en NestJS con Prisma y PostgreSQL. Incluye inicio de sesión ' +
            'con Google o email y se despliega con Docker en Google Cloud Run.',
        technologies: [
            'React Native',
            'Expo',
            'React',
            'TypeScript',
            'NestJS',
            'Prisma',
            'PostgreSQL',
            'Docker',
            'Cloud Run',
        ],
        demoUrl: 'https://lucapp.cl',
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