import { Image } from 'expo-image';
import { useEffect, useState, type PropsWithChildren } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { SectionContainer } from '@/components/layout/SectionContainer';
import { DuskGradient } from '@/components/ui/DuskGradient';
import { GradientText } from '@/components/ui/GradientText';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { clamp, useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, radius, spacing } from '@/theme';

export function AboutSection() {
    const { isPhone, isDesktop } = useResponsive();

    const bio = <BioTile />;
    const photo = <PhotoTile style={isPhone ? styles.photoPhone : styles.photoFill} />;
    const migration = <MigrationTile />;
    const clock = <ClockTile />;

    return (
        <SectionContainer>
            <SectionTitle
                title="Sobre mí"
                description="Backend sólido, interfaces cuidadas y foco en código que se puede mantener."
            />

            {isDesktop && (
                <View style={styles.stack}>
                    <View style={styles.row}>
                        <View style={styles.wide}>{bio}</View>
                        <View style={styles.narrow}>{photo}</View>
                    </View>
                    <View style={styles.row}>
                        <View style={styles.half}>{migration}</View>
                        <View style={styles.half}>{clock}</View>
                    </View>
                </View>
            )}

            {!isDesktop && !isPhone && (
                <View style={styles.stack}>
                    {bio}
                    <View style={styles.row}>
                        <View style={styles.half}>{photo}</View>
                        <View style={[styles.half, styles.stack]}>
                            {migration}
                            {clock}
                        </View>
                    </View>
                </View>
            )}

            {isPhone && (
                <View style={styles.stack}>
                    {bio}
                    {photo}
                    {migration}
                    {clock}
                </View>
            )}
        </SectionContainer>
    );
}

function Tile({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
    return <View style={[styles.tile, style]}>{children}</View>;
}

function BioTile() {
    const { width } = useResponsive();
    const size = clamp(22, width * 0.024, 32);

    return (
        <Tile style={styles.grow}>
            <Text style={styles.label}>Perfil</Text>
            <Text style={[styles.lead, { fontSize: size, lineHeight: size * 1.22 }]}>
                Desarrollo full stack con experiencia en aplicaciones{' '}
                <GradientText>de alta concurrencia</GradientText> para el sector
                financiero.
            </Text>
            <Text style={styles.paragraph}>
                Trabajo como Software Developer en ImageMaker para Banco de Chile,
                en backend y mobile. Modernizo servicios con Java y Spring Boot,
                desarrollo APIs REST y mantengo la app React Native para Android e
                iOS, cuidando la calidad con Clean Code, principios SOLID, pruebas
                con JUnit y CI/CD.
            </Text>
            <Text style={styles.paragraph}>
                Antes trabajé en Consorcio construyendo interfaces con Vue.js y
                servicios con NestJS y Node.js. Estudio Ingeniería en Informática en
                Duoc UC.
            </Text>
        </Tile>
    );
}

function PhotoTile({ style }: { style?: StyleProp<ViewStyle> }) {
    return (
        <Tile style={[styles.photoTile, style]}>
            <Image
                source={require('../../../assets/images/profile.jpg')}
                accessibilityLabel="José Astorga frente a Santiago y la cordillera"
                contentFit="cover"
                style={styles.photo}
            />
            <View style={styles.photoTag}>
                <Text style={styles.photoTagText}>Santiago, Chile</Text>
                <Text style={styles.photoTagText}>Cordillera de los Andes</Text>
            </View>
        </Tile>
    );
}

function MigrationTile() {
    const { width } = useResponsive();
    const size = clamp(34, width * 0.04, 56);
    const numberStyle = [styles.bigNumber, { fontSize: size, lineHeight: size * 1.1 }];

    return (
        <Tile style={styles.grow}>
            <Text style={styles.label}>Proyecto actual en Banco de Chile</Text>
            <View style={styles.migration}>
                <Text style={numberStyle}>11</Text>
                <View style={styles.arrow}>
                    <DuskGradient style={styles.arrowLine} />
                    <View style={styles.arrowHead} />
                </View>
                <Text style={numberStyle}>
                    <GradientText>21</GradientText>
                </Text>
            </View>
            <Text style={styles.caption}>Participo en la migración de Java 11 a Java 21.</Text>
        </Tile>
    );
}

function formatSantiagoTime() {
    try {
        return new Intl.DateTimeFormat('es-CL', {
            hour: '2-digit',
            minute: '2-digit',
            hourCycle: 'h23',
            timeZone: 'America/Santiago',
        }).format(new Date());
    } catch {
        return '';
    }
}

function ClockTile() {
    const { width } = useResponsive();
    const size = clamp(34, width * 0.04, 56);
    // Se calcula después de montar para que el HTML estático no quede desfasado.
    const [time, setTime] = useState('--:--');

    useEffect(() => {
        const tick = () => setTime(formatSantiagoTime() || '--:--');
        tick();
        const timer = setInterval(tick, 15000);
        return () => clearInterval(timer);
    }, []);

    return (
        <Tile style={styles.grow}>
            <Text style={styles.label}>Hora en Santiago</Text>
            <Text style={[styles.bigNumber, { fontSize: size, lineHeight: size * 1.1 }]}>
                {time}
            </Text>
            <Text style={styles.caption}>Trabajo en horario de Chile continental.</Text>
        </Tile>
    );
}

const styles = StyleSheet.create({
    stack: {
        gap: spacing.md,
    },
    row: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    wide: {
        flex: 2,
    },
    narrow: {
        flex: 1,
    },
    half: {
        flex: 1,
    },
    grow: {
        flexGrow: 1,
    },
    tile: {
        overflow: 'hidden',
        padding: 28,
        borderRadius: radius.xl,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    label: {
        marginBottom: 10,
        color: colors.textMuted,
        fontFamily: fonts.bodySemiBold,
        fontSize: 13,
    },
    lead: {
        marginBottom: 22,
        color: colors.text,
        fontFamily: fonts.heading,
        letterSpacing: -0.8,
    },
    paragraph: {
        maxWidth: 640,
        marginBottom: 14,
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 17,
        lineHeight: 27,
    },
    photoTile: {
        padding: 0,
    },
    photoFill: {
        flex: 1,
        minHeight: 320,
    },
    photoPhone: {
        height: 340,
    },
    photo: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        transform: [{ scale: 1.12 }],
    },
    photoTag: {
        position: 'absolute',
        left: 14,
        right: 14,
        bottom: 14,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 8,
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: radius.md,
        backgroundColor: 'rgba(8, 9, 26, 0.82)',
    },
    photoTagText: {
        color: colors.text,
        fontFamily: fonts.bodySemiBold,
        fontSize: 14,
    },
    migration: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    bigNumber: {
        color: colors.text,
        fontFamily: fonts.display,
        letterSpacing: -2,
    },
    arrow: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },
    arrowLine: {
        flex: 1,
        height: 3,
        borderRadius: 3,
    },
    arrowHead: {
        width: 0,
        height: 0,
        borderTopWidth: 7,
        borderBottomWidth: 7,
        borderLeftWidth: 10,
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        borderLeftColor: colors.cobalt,
    },
    caption: {
        marginTop: 12,
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 15,
    },
});
