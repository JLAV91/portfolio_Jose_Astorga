import { useEffect, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '@/theme';

// Tecnologías en movimiento. Las marcadas como "current" son las que
// uso hoy en producción y se muestran resaltadas.
const technologies = [
    { name: 'Java 21', current: true },
    { name: 'Spring Boot', current: true },
    { name: 'React Native', current: true },
    { name: 'TypeScript' },
    { name: 'PostgreSQL' },
    { name: 'JUnit', current: true },
    { name: 'Vue.js' },
    { name: 'NestJS' },
    { name: 'Docker' },
    { name: 'Kubernetes' },
    { name: 'AWS' },
    { name: 'Google Cloud' },
    { name: 'Jenkins' },
    { name: 'Git' },
];

export function TechnologyStrip() {
    const [translateX] = useState(() => new Animated.Value(0));
    const [groupWidth, setGroupWidth] = useState(0);
    const [containerWidth, setContainerWidth] = useState(0);

    const copies = groupWidth > 0
        ? Math.max(2, Math.ceil(containerWidth / groupWidth) + 1)
        : 2;

    useEffect(() => {
        if (groupWidth === 0) {
            return;
        }

        translateX.setValue(0);

        const animation = Animated.loop(
            Animated.timing(translateX, {
                toValue: -groupWidth,
                duration: (groupWidth / 45) * 1000,
                easing: Easing.linear,
                useNativeDriver: Platform.OS !== 'web',
                isInteraction: false,
            }),
        );

        animation.start();

        return () => animation.stop();
    }, [groupWidth, translateX]);

    return (
        <View
            style={styles.strip}
            accessibilityLabel="Tecnologías con las que trabajo"
            onLayout={(event) => setContainerWidth(event.nativeEvent.layout.width)}
        >
            <Animated.View style={[styles.track, { transform: [{ translateX }] }]}>
                {Array.from({ length: copies }, (_, copyIndex) => (
                    <View
                        key={copyIndex}
                        style={styles.group}
                        aria-hidden={copyIndex > 0}
                        importantForAccessibility={copyIndex > 0 ? 'no-hide-descendants' : 'auto'}
                        onLayout={
                            copyIndex === 0
                                ? (event) => setGroupWidth(event.nativeEvent.layout.width)
                                : undefined
                        }
                    >
                        {technologies.map((technology) => (
                            <View key={technology.name} style={styles.item}>
                                <Text
                                    style={[
                                        styles.label,
                                        technology.current && styles.current,
                                    ]}
                                >
                                    {technology.name}
                                </Text>
                                <View style={styles.dot} />
                            </View>
                        ))}
                    </View>
                ))}
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    strip: {
        width: '100%',
        overflow: 'hidden',
        backgroundColor: colors.background,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: colors.border,
        paddingVertical: 22,
    },
    track: {
        flexDirection: 'row',
        alignSelf: 'flex-start',
    },
    group: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 0,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 48,
        paddingRight: 48,
    },
    label: {
        color: 'rgba(255, 255, 255, 0.24)',
        fontFamily: fonts.heading,
        fontSize: 26,
        letterSpacing: -0.8,
    },
    current: {
        color: colors.text,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.rose,
    },
});
