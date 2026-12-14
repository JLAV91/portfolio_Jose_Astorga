import { Image } from 'expo-image';
import { Platform, StyleSheet, Text, View, type ImageSourcePropType } from 'react-native';

import { colors, fonts } from '@/theme';

import type { Project } from './types';

type MockupProps = {
    active?: boolean;
};

const transition = Platform.select({
    web: {
        transitionProperty: 'transform',
        transitionDuration: '600ms',
        transitionTimingFunction: 'cubic-bezier(.2,.8,.2,1)',
    } as object,
    default: {},
});

type PhoneMockupProps = MockupProps & {
    image: ImageSourcePropType;
    label: string;
};

// Captura real de la app dentro de un marco de teléfono.
export function PhoneMockup({ active, image, label }: PhoneMockupProps) {
    return (
        <View
            style={[
                styles.phone,
                transition,
                { transform: active ? [{ translateY: -6 }] : [{ rotate: '-4deg' }] },
            ]}
        >
            <Image
                source={image}
                accessibilityLabel={label}
                contentFit="cover"
                contentPosition="top"
                style={styles.screen}
            />
        </View>
    );
}

// Navegador con el endpoint real del backend del portafolio.
export function BrowserMockup({ active }: MockupProps) {
    return (
        <View
            style={[
                styles.browser,
                transition,
                { transform: active ? [{ translateY: -6 }] : [{ rotate: '2deg' }] },
            ]}
        >
            <View style={styles.browserBar}>
                <View style={styles.light} />
                <View style={styles.light} />
                <View style={styles.light} />
                <Text numberOfLines={1} style={styles.url}>GET /api/v1/projects</Text>
            </View>

            <View style={styles.browserBody}>
                <View style={styles.miniHero}>
                    <Text style={styles.miniHeroText}>José Astorga</Text>
                </View>

                <View style={styles.code}>
                    <Text style={styles.codeText}>
                        <Text style={styles.comment}>{'// ProjectController.java\n'}</Text>
                        <Text style={styles.keyword}>@GetMapping</Text>
                        {'\n'}
                        {'ResponseEntity<List<ProjectResponse>> findAll() {\n'}
                        {'  '}
                        <Text style={styles.keyword}>return</Text>
                        {' ResponseEntity.ok(service.findAll());\n}'}
                    </Text>
                </View>
            </View>
        </View>
    );
}

export function ProjectMockup({ project, active }: MockupProps & { project: Project }) {
    return project.preview === 'mobile' && project.cover
        ? (
            <PhoneMockup
                active={active}
                image={project.cover}
                label={project.coverLabel ?? `Captura de ${project.title}`}
            />
        )
        : <BrowserMockup active={active} />;
}

const styles = StyleSheet.create({
    phone: {
        width: 220,
        height: 440,
        overflow: 'hidden',
        borderRadius: 38,
        borderWidth: 7,
        borderColor: '#23264f',
        backgroundColor: '#000000',
        boxShadow: '0 40px 80px -30px rgba(0, 0, 0, 0.9)',
    },
    screen: {
        width: '100%',
        height: '100%',
    },
    browser: {
        width: '100%',
        maxWidth: 440,
        overflow: 'hidden',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#2a2d5c',
        backgroundColor: '#05061a',
        boxShadow: '0 40px 80px -30px rgba(0, 0, 0, 0.9)',
    },
    browserBar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    light: {
        width: 9,
        height: 9,
        borderRadius: 5,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
    },
    url: {
        flex: 1,
        marginLeft: 10,
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        color: colors.textMuted,
        fontFamily: fonts.code,
        fontSize: 11,
    },
    browserBody: {
        gap: 12,
        padding: 18,
    },
    miniHero: {
        height: 56,
        justifyContent: 'flex-end',
        paddingHorizontal: 12,
        paddingBottom: 8,
        borderRadius: 12,
        backgroundColor: '#2a1a4d',
    },
    miniHeroText: {
        color: colors.text,
        fontFamily: fonts.display,
        fontSize: 18,
        letterSpacing: -0.7,
    },
    code: {
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 12,
        backgroundColor: '#0b0c24',
    },
    codeText: {
        color: '#c9cbe8',
        fontFamily: fonts.code,
        fontSize: 12,
        lineHeight: 20,
    },
    comment: {
        color: '#6f73a3',
    },
    keyword: {
        color: colors.rose,
    },
});
