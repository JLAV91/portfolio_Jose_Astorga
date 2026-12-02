import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Button } from '@/components/ui/Button';
import { DownloadCV } from '@/components/ui/DownloadCV';
import { GradientText } from '@/components/ui/GradientText';
import { clamp, useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, layout, radius } from '@/theme';
import type { SectionId } from '@/types/navigation';

import { RidgeCanvas } from './RidgeCanvas';

type HeroSectionProps = {
    onNavigate: (sectionId: SectionId) => void;
};

const enter = (delay: number) => FadeInDown.duration(900).delay(delay);

export function HeroSection({ onNavigate }: HeroSectionProps) {
    const { width, height, gutter, isPhone } = useResponsive();
    const nameSize = clamp(46, width * 0.105, 168);
    const sunSize = clamp(180, width * 0.22, 320);

    return (
        <View style={[styles.hero, { minHeight: clamp(640, height, 980) }]}>
            <LinearGradient
                colors={['#08091a', '#14164a', '#3a1d4f']}
                locations={[0, 0.55, 1]}
                style={StyleSheet.absoluteFill}
            />

            <LinearGradient
                colors={['#ffd29a', colors.orange, colors.rose]}
                locations={[0, 0.45, 0.85]}
                style={[
                    styles.sun,
                    {
                        width: sunSize,
                        height: sunSize,
                        borderRadius: sunSize / 2,
                        right: isPhone ? -sunSize * 0.2 : width * 0.16,
                        bottom: isPhone ? '46%' : '34%',
                    },
                ]}
            />

            <RidgeCanvas />

            <View style={[styles.content, { paddingHorizontal: gutter }]}>
                <View style={[styles.grid, isPhone && styles.gridStacked]}>
                    <View style={styles.copy}>
                        <Animated.View entering={enter(0)} style={styles.kicker}>
                            <View style={styles.onlineDot} />
                            <Text style={styles.kickerText}>
                                Disponible para nuevos proyectos
                            </Text>
                        </Animated.View>

                        <Animated.View entering={enter(80)}>
                            <Text
                                accessibilityRole="header"
                                style={[
                                    styles.name,
                                    {
                                        fontSize: nameSize,
                                        lineHeight: nameSize * 0.92,
                                        letterSpacing: -nameSize * 0.055,
                                    },
                                ]}
                            >
                                José{'\n'}
                                <GradientText>Astorga</GradientText>
                            </Text>
                        </Animated.View>

                        <Animated.Text entering={enter(200)} style={styles.lede}>
                            Desarrollador Full Stack y Mobile en Santiago. Hoy construyo
                            backend con Java y Spring Boot y la app React Native de
                            Banco de Chile.
                        </Animated.Text>
                    </View>

                    <Animated.View
                        entering={enter(300)}
                        style={[styles.card, isPhone && styles.cardFull]}
                    >
                        <View style={styles.person}>
                            <Image
                                source={require('../../../assets/images/profile.jpg')}
                                accessibilityLabel="Fotografía de José Astorga Varas"
                                contentFit="cover"
                                style={styles.avatar}
                            />
                            <View style={styles.personText}>
                                <Text style={styles.personName}>José Astorga Varas</Text>
                                <Text style={styles.personRole}>
                                    Software Developer · ImageMaker
                                </Text>
                            </View>
                        </View>

                        <View style={styles.actions}>
                            <View style={styles.action}>
                                <Button
                                    label="Proyectos"
                                    variant="hot"
                                    compact
                                    onPress={() => onNavigate('projects')}
                                />
                            </View>
                            <View style={styles.action}>
                                <DownloadCV label="CV ↓" compact />
                            </View>
                        </View>
                    </Animated.View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    hero: {
        width: '100%',
        justifyContent: 'flex-end',
        overflow: 'hidden',
        backgroundColor: colors.background,
    },
    sun: {
        position: 'absolute',
        opacity: 0.85,
        boxShadow: '0 0 120px 40px rgba(255, 106, 90, 0.27)',
    },
    content: {
        width: '100%',
        paddingTop: 120,
        paddingBottom: 56,
    },
    grid: {
        width: '100%',
        maxWidth: layout.maxWidth,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 32,
    },
    gridStacked: {
        flexDirection: 'column',
        alignItems: 'stretch',
    },
    copy: {
        flexShrink: 1,
    },
    kicker: {
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 8,
        paddingLeft: 10,
        paddingRight: 14,
        marginBottom: 24,
        borderRadius: radius.pill,
        backgroundColor: 'rgba(255, 255, 255, 0.07)',
        borderWidth: 1,
        borderColor: colors.border,
    },
    onlineDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.online,
        boxShadow: '0 0 0 4px rgba(62, 224, 143, 0.2)',
    },
    kickerText: {
        color: colors.text,
        fontFamily: fonts.bodySemiBold,
        fontSize: 14,
    },
    name: {
        color: colors.text,
        fontFamily: fonts.display,
    },
    lede: {
        maxWidth: 520,
        marginTop: 26,
        color: colors.textSoft,
        fontFamily: fonts.body,
        fontSize: 19,
        lineHeight: 29,
    },
    card: {
        width: 330,
        padding: 18,
        borderRadius: radius.lg,
        backgroundColor: 'rgba(15, 17, 48, 0.78)',
        borderWidth: 1,
        borderColor: colors.border,
    },
    cardFull: {
        width: '100%',
    },
    person: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 18,
    },
    personText: {
        flex: 1,
    },
    personName: {
        color: colors.text,
        fontFamily: fonts.bodyBold,
        fontSize: 16,
    },
    personRole: {
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 14,
    },
    actions: {
        flexDirection: 'row',
        gap: 8,
        marginTop: 16,
    },
    action: {
        flex: 1,
    },
});
