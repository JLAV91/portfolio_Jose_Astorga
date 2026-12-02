import { Link, type Href } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius } from '@/theme';

import { DuskGradient } from './DuskGradient';

type ButtonVariant = 'hot' | 'ghost' | 'light';

type ButtonProps = {
    label: string;
    variant?: ButtonVariant;
    onPress?: () => void;
    href?: Href;
    external?: boolean;
    accessibilityLabel?: string;
    compact?: boolean;
};

export function Button({
    label,
    variant = 'ghost',
    onPress,
    href,
    external,
    accessibilityLabel,
    compact,
}: ButtonProps) {
    const [hovered, setHovered] = useState(false);
    const [pressed, setPressed] = useState(false);

    const pressable = (
        <Pressable
            accessibilityRole={href ? 'link' : 'button'}
            accessibilityLabel={accessibilityLabel}
            onPress={onPress}
            onHoverIn={() => setHovered(true)}
            onHoverOut={() => setHovered(false)}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            // expo-router (Link asChild) exige un objeto de estilos plano.
            style={StyleSheet.flatten([
                styles.base,
                compact && styles.compact,
                variant === 'ghost' && styles.ghost,
                variant === 'ghost' && hovered && styles.ghostHovered,
                variant === 'light' && styles.light,
                hovered && styles.lifted,
                pressed && styles.pressed,
                webTransition,
            ])}
        >
            {variant === 'hot' && (
                <DuskGradient style={StyleSheet.absoluteFill} />
            )}
            <View style={styles.labelWrap}>
                <Text
                    style={[
                        styles.label,
                        variant === 'light' && styles.lightLabel,
                    ]}
                >
                    {label}
                </Text>
            </View>
        </Pressable>
    );

    if (!href) {
        return pressable;
    }

    return (
        <Link
            href={href}
            asChild
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
        >
            {pressable}
        </Link>
    );
}

const webTransition = Platform.select({
    web: {
        transitionProperty: 'transform, background-color',
        transitionDuration: '200ms',
    } as object,
    default: {},
});

const styles = StyleSheet.create({
    base: {
        minHeight: 48,
        paddingHorizontal: 22,
        borderRadius: radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    compact: {
        minHeight: 46,
        paddingHorizontal: 16,
    },
    ghost: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: colors.border,
    },
    ghostHovered: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    light: {
        backgroundColor: colors.text,
    },
    lifted: {
        transform: [{ translateY: -2 }],
    },
    pressed: {
        opacity: 0.85,
        transform: [{ scale: 0.98 }],
    },
    labelWrap: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    label: {
        color: '#ffffff',
        fontFamily: fonts.bodyBold,
        fontSize: 15,
    },
    lightLabel: {
        color: colors.onPrimary,
    },
});
