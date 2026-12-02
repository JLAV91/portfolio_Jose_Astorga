import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { SectionContainer } from '@/components/layout/SectionContainer';
import { DuskGradient } from '@/components/ui/DuskGradient';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { TechnologyTags } from '@/components/ui/TechnologyTags';
import { useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, radius, spacing } from '@/theme';

import { experiences } from './data';

const RAIL = 40;

export function ExperienceSection() {
    const { isDesktop, isPhone } = useResponsive();
    const rail = isPhone ? 28 : RAIL;

    return (
        <SectionContainer flushTop>
            <SectionTitle
                title="Trayectoria"
                description="De full stack con Vue y NestJS a backend y mobile para Banco de Chile."
            />

            <View style={[styles.timeline, { paddingLeft: rail }]}>
                <LinearGradient
                    colors={[colors.rose, colors.cobalt, 'rgba(61, 90, 254, 0)']}
                    locations={[0, 0.7, 1]}
                    style={styles.line}
                />

                {experiences.map((experience, index) => {
                    const isCurrent = index === 0;

                    return (
                        <View
                            key={experience.id}
                            style={[styles.card, isDesktop && styles.cardRow]}
                        >
                            <View
                                style={[
                                    styles.dot,
                                    { left: -rail + 2 },
                                    isCurrent && styles.dotCurrent,
                                ]}
                            />

                            <View style={[styles.summary, isDesktop && styles.summaryRow]}>
                                <Text style={[styles.period, isCurrent && styles.periodCurrent]}>
                                    {experience.period}
                                </Text>
                                <Text accessibilityRole="header" style={styles.role}>
                                    {experience.role}
                                </Text>
                                <Text style={styles.company}>{experience.company}</Text>
                                {!!experience.technologies?.length && (
                                    <TechnologyTags technologies={experience.technologies} />
                                )}
                            </View>

                            <View style={[styles.highlights, isDesktop && styles.highlightsRow]}>
                                {experience.highlights.map((highlight) => (
                                    <View key={highlight} style={styles.highlight}>
                                        <DuskGradient style={styles.bullet} />
                                        <Text style={styles.highlightText}>{highlight}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    );
                })}
            </View>
        </SectionContainer>
    );
}

const styles = StyleSheet.create({
    timeline: {
        position: 'relative',
        gap: spacing.lg - 4,
    },
    line: {
        position: 'absolute',
        left: 8,
        top: 8,
        bottom: 8,
        width: 2,
        borderRadius: 2,
    },
    card: {
        position: 'relative',
        gap: spacing.lg,
        padding: 28,
        borderRadius: radius.xl,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    cardRow: {
        flexDirection: 'row',
        gap: 48,
        padding: 36,
    },
    dot: {
        position: 'absolute',
        top: 36,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: colors.background,
        borderWidth: 3,
        borderColor: colors.rose,
    },
    dotCurrent: {
        backgroundColor: colors.rose,
        boxShadow: '0 0 0 6px rgba(255, 61, 127, 0.2)',
    },
    summary: {
        gap: 6,
    },
    summaryRow: {
        flex: 0.8,
    },
    period: {
        color: colors.textMuted,
        fontFamily: fonts.bodyBold,
        fontSize: 14,
    },
    periodCurrent: {
        color: colors.orange,
    },
    role: {
        marginTop: 4,
        color: colors.text,
        fontFamily: fonts.heading,
        fontSize: 24,
        lineHeight: 29,
        letterSpacing: -0.6,
    },
    company: {
        marginBottom: 10,
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 15,
    },
    highlights: {
        gap: 12,
    },
    highlightsRow: {
        flex: 1.4,
    },
    highlight: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
    },
    bullet: {
        width: 10,
        height: 2,
        marginTop: 13,
    },
    highlightText: {
        flex: 1,
        color: colors.text,
        fontFamily: fonts.body,
        fontSize: 17,
        lineHeight: 27,
    },
});
