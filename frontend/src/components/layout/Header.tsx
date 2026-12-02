import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, radius } from '@/theme';
import type { SectionId } from '@/types/navigation';

type HeaderProps = {
    onNavigate: (section: SectionId) => void;
};

type NavigationItem = {
    id: SectionId;
    label: string;
    compact?: boolean;
};

const navigationItems: NavigationItem[] = [
    { id: 'about', label: 'Sobre mí' },
    { id: 'projects', label: 'Proyectos', compact: true },
    { id: 'experience', label: 'Trayectoria' },
    { id: 'education', label: 'Estudios' },
];

// Barra flotante con efecto de vidrio, centrada sobre la portada.
export function Header({ onNavigate }: HeaderProps) {
    const insets = useSafeAreaInsets();
    const { width } = useResponsive();
    const isCompact = width < 720;

    const items = navigationItems.filter(
        (item) => !isCompact || item.compact,
    );

    return (
        <View
            pointerEvents="box-none"
            style={[styles.wrapper, { top: insets.top + 14 }]}
        >
            <View style={[styles.bar, glass]}>
                {items.map((item) => (
                    <NavigationButton
                        key={item.id}
                        label={item.label}
                        onPress={() => onNavigate(item.id)}
                    />
                ))}
                <NavigationButton
                    label="Contacto"
                    highlighted
                    onPress={() => onNavigate('contact')}
                />
            </View>
        </View>
    );
}

type NavigationButtonProps = {
    label: string;
    onPress: () => void;
    highlighted?: boolean;
};

function NavigationButton({ label, onPress, highlighted }: NavigationButtonProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            onHoverIn={() => setHovered(true)}
            onHoverOut={() => setHovered(false)}
            style={[
                styles.item,
                hovered && styles.itemHovered,
                highlighted && styles.itemHighlighted,
            ]}
        >
            <Text
                style={[
                    styles.itemText,
                    hovered && styles.itemTextHovered,
                    highlighted && styles.itemTextHighlighted,
                ]}
            >
                {label}
            </Text>
        </Pressable>
    );
}

const glass = Platform.select({
    web: {
        backdropFilter: 'blur(16px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(16px) saturate(1.4)',
    } as object,
    default: {},
});

const styles = StyleSheet.create({
    wrapper: {
        position: 'absolute',
        left: 0,
        right: 0,
        zIndex: 20,
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    bar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        padding: 6,
        borderRadius: radius.pill,
        backgroundColor: 'rgba(15, 17, 48, 0.72)',
        borderWidth: 1,
        borderColor: colors.border,
    },
    item: {
        minHeight: 40,
        justifyContent: 'center',
        paddingHorizontal: 16,
        borderRadius: radius.pill,
    },
    itemHovered: {
        backgroundColor: 'rgba(255, 255, 255, 0.07)',
    },
    itemHighlighted: {
        backgroundColor: colors.text,
    },
    itemText: {
        color: colors.textMuted,
        fontFamily: fonts.bodyBold,
        fontSize: 14,
    },
    itemTextHovered: {
        color: colors.text,
    },
    itemTextHighlighted: {
        color: colors.onPrimary,
    },
});
