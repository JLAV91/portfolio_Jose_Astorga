import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, radius } from '@/theme';

import { education } from './data';

const GAP = 16;

function toSentenceCase(value: string) {
    return value.charAt(0) + value.slice(1).toLowerCase();
}

export function EducationSection() {
    const { isDesktop, isPhone } = useResponsive();
    const columns = isDesktop ? 3 : isPhone ? 1 : 2;

    return (
        <SectionContainer flushTop>
            <SectionTitle
                title="Estudios"
                description="Formación académica en curso y certificaciones."
            />

            <View style={styles.grid}>
                {education.map((item, index) => {
                    const isMain = index === 0;

                    return (
                        <View
                            key={item.id}
                            style={[styles.cell, { width: `${100 / columns}%` }]}
                        >
                            <View style={[styles.card, isMain && styles.cardMain]}>
                                {isMain && (
                                    <LinearGradient
                                        colors={[colors.orange, colors.rose, colors.cobalt]}
                                        locations={[0, 0.55, 1]}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        style={StyleSheet.absoluteFill}
                                    />
                                )}
                                <Text style={[styles.category, isMain && styles.onGradient]}>
                                    {toSentenceCase(item.category)}
                                </Text>
                                <Text accessibilityRole="header" style={styles.title}>
                                    {item.title}
                                </Text>
                                <Text style={[styles.institution, isMain && styles.onGradient]}>
                                    {item.institution}
                                    {item.period ? ` · ${item.period}` : ''}
                                </Text>
                                {item.certificateUrl && (
                                    <Link
                                        href={item.certificateUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={styles.link}
                                    >
                                        Ver certificado ↗
                                    </Link>
                                )}
                            </View>
                        </View>
                    );
                })}
            </View>
        </SectionContainer>
    );
}

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        margin: -GAP / 2,
    },
    cell: {
        padding: GAP / 2,
    },
    card: {
        flex: 1,
        gap: 6,
        overflow: 'hidden',
        padding: 22,
        borderRadius: radius.lg,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    cardMain: {
        borderWidth: 0,
    },
    category: {
        color: colors.textMuted,
        fontFamily: fonts.bodySemiBold,
        fontSize: 13,
    },
    onGradient: {
        color: 'rgba(255, 255, 255, 0.88)',
    },
    title: {
        color: colors.text,
        fontFamily: fonts.heading,
        fontSize: 17,
        lineHeight: 22,
        letterSpacing: -0.5,
    },
    institution: {
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 15,
    },
    link: {
        alignSelf: 'flex-start',
        marginTop: 'auto',
        paddingTop: 8,
        color: colors.orange,
        fontFamily: fonts.bodyBold,
        fontSize: 14,
    },
});
