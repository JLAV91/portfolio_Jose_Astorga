import type { ImageSourcePropType } from 'react-native';

export type ProjectPreview = 'mobile' | 'web';

export type ProjectScreenshot = {
    image: ImageSourcePropType;
    title: string;
    caption: string;
};

export type Project = {
    id: number;
    slug: string;
    title: string;
    category: string;
    preview: ProjectPreview;
    shortDescription: string;
    description: string;
    technologies?: string[];
    demoUrl?: `https://${string}`;
    // Captura que se muestra dentro del teléfono (solo preview 'mobile').
    cover?: ImageSourcePropType;
    coverLabel?: string;
    // Funcionalidades destacadas, en la página del proyecto.
    highlights?: string[];
    // Galería de capturas reales, en la página del proyecto.
    screenshots?: ProjectScreenshot[];
    screenshotsNote?: string;
};
