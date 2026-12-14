import type { Project } from './types';

export const projects: Project[] = [
    {
        id: 3,
        slug: 'clubfin',
        title: 'ClubFin',
        category: 'App web instalable (PWA)',
        preview: 'mobile',
        shortDescription:
            'Finanzas transparentes, cuotas y vida de club para un club de vóleibol, desde el celular.',
        description:
            'ClubFin nació para el club de vóleibol Punto Impacto: la directiva registra cada ingreso y ' +
            'egreso con su boleta, y las familias ven el saldo, los movimientos y los comprobantes desde ' +
            'el celular. Nada se borra ni se edita: los errores se corrigen con un asiento inverso, los ' +
            'egresos grandes necesitan la aprobación de otro dirigente y cada mes se cierra con una ' +
            'rendición en PDF. Además, cada profe lleva las cuotas y planillas de sus categorías, los ' +
            'apoderados informan sus pagos con la foto de la transferencia, y el club publica noticias, ' +
            'avisos y un calendario con entrenamientos semanales. Es una PWA en React y TypeScript sobre ' +
            'Supabase, con las reglas de negocio y los permisos por rol en PostgreSQL (RLS, triggers y ' +
            'pruebas SQL en CI), y funciona con costo cero en Cloudflare Workers.',
        technologies: [
            'React',
            'TypeScript',
            'Vite',
            'Tailwind CSS',
            'PWA',
            'Supabase',
            'PostgreSQL',
            'Cloudflare Workers',
            'GitHub Actions',
        ],
        demoUrl: 'https://clubfin.joseastorgavaras.workers.dev',
        cover: require('../../../assets/images/clubfin/finanzas.jpg'),
        coverLabel: 'Saldo y finanzas del club en ClubFin',
        highlights: [
            'Movimientos inmutables: se corrigen con un asiento inverso y todo queda auditado.',
            'Doble aprobación de egresos sobre un monto y cierre mensual con rendición en PDF.',
            'Metas de recaudación y caja por evento (rifas, completadas, torneos).',
            'Cuotas y planillas por deportista, con pagos informados por los apoderados.',
            'Cuatro roles (superadmin, directiva, profe y apoderado) protegidos con RLS en la base de datos.',
            'Noticias, avisos fijados y calendario con entrenamientos que se repiten cada semana.',
        ],
        screenshotsNote: 'Capturas con datos de demostración, sin información real del club.',
        screenshots: [
            {
                image: require('../../../assets/images/clubfin/club.jpg'),
                title: 'Inicio del club',
                caption: 'Avisos fijados, próximos eventos y noticias del club.',
            },
            {
                image: require('../../../assets/images/clubfin/finanzas.jpg'),
                title: 'Finanzas',
                caption: 'Saldo disponible, ingresos y egresos por mes, y metas.',
            },
            {
                image: require('../../../assets/images/clubfin/movimientos.jpg'),
                title: 'Movimientos',
                caption: 'Cada peso con su boleta; los egresos grandes esperan aprobación.',
            },
            {
                image: require('../../../assets/images/clubfin/meta.jpg'),
                title: 'Metas',
                caption: 'Cuánto se ha reunido para el viaje y qué aportó a la meta.',
            },
            {
                image: require('../../../assets/images/clubfin/cierres.jpg'),
                title: 'Cierres y rendiciones',
                caption: 'Meses cerrados que ya no cambian y rendición en PDF.',
            },
            {
                image: require('../../../assets/images/clubfin/equipo.jpg'),
                title: 'Equipo',
                caption: 'El profe ve quién está al día y confirma los pagos informados.',
            },
            {
                image: require('../../../assets/images/clubfin/micuenta.jpg'),
                title: 'Mi cuenta',
                caption: 'Cada apoderado ve lo que debe su hija e informa el pago.',
            },
            {
                image: require('../../../assets/images/clubfin/calendario.jpg'),
                title: 'Calendario',
                caption: 'Entrenamientos, partidos, torneos y reuniones por categoría.',
            },
        ],
    },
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
        cover: require('../../../assets/images/lucapp-tablero.jpg'),
        coverLabel: 'Tablero mensual de Lucapp en el teléfono',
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