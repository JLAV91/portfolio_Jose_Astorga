import Head from 'expo-router/head';

import { colors } from '@/theme';

type PageMetadataProps = {
    title: string;
    description: string;
};

export function PageMetadata({ title, description }: PageMetadataProps) {
    return (
        <Head>
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="theme-color" content={colors.background} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content="website" />
            <meta property="og:locale" content="es_CL" />
            <meta name="twitter:card" content="summary" />
        </Head>
    );
}
