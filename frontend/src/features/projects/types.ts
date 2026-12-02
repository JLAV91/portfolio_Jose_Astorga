export type ProjectPreview = 'mobile' | 'web';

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
};
