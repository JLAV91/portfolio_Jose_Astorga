import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, radius, spacing } from '@/theme';

import type { ProjectScreenshot } from './types';

type ProjectGalleryProps = {
    screenshots: ProjectScreenshot[];
    note?: string;
};

// Galería de capturas reales en marcos de teléfono: 4 columnas en escritorio, 2 en teléfono.
export function ProjectGallery({ screenshots, note }: ProjectGalleryProps) {
    const { isPhone, isDesktop } = useResponsive();
    const basis = isDesktop ? '23%' : isPhone ? '46%' : '30%';

    return (
        <View style={styles.section}>
            <View style={styles.header}>
                <Text accessibilityRole="header" style={styles.title}>
                    Capturas
                </Text>
                {!!note && <Text style={styles.note}>{note}</Text>}
            </View>

            <View style={styles.grid}>
                {screenshots.map((shot) => (
                    <View key={shot.title} style={[styles.item, { flexBasis: basis }]}>
                        <View style={styles.phone}>
                            <Image
                                source={shot.image}
                                accessibilityLabel={`${shot.title}: ${shot.caption}`}
                                contentFit="cover"
                                contentPosition="top"
                                style={styles.screen}
                            />
                        </View>
                        <Text style={styles.shotTitle}>{shot.title}</Text>
                        <Text style={styles.caption}>{shot.caption}</Text>
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    section: {
        gap: spacing.lg,
        marginTop: spacing.xl,
    },
    header: {
        gap: spacing.xs,
    },
    title: {
        color: colors.text,
        fontFamily: fonts.heading,
        fontSize: 28,
        letterSpacing: -0.8,
    },
    note: {
        color: colors.textMuted,
        fontFamily: fonts.code,
        fontSize: 13,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        rowGap: spacing.xl,
    },
    item: {
        flexGrow: 0,
        flexShrink: 0,
        gap: spacing.sm,
    },
    phone: {
        width: '100%',
        aspectRatio: 1 / 2,
        overflow: 'hidden',
        borderRadius: radius.xl,
        borderWidth: 5,
        borderColor: '#23264f',
        backgroundColor: '#000000',
        boxShadow: '0 30px 60px -30px rgba(0, 0, 0, 0.9)',
    },
    screen: {
        width: '100%',
        height: '100%',
    },
    shotTitle: {
        marginTop: spacing.xs,
        color: colors.text,
        fontFamily: fonts.bodyBold,
        fontSize: 16,
    },
    caption: {
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 14,
        lineHeight: 21,
    },
});
