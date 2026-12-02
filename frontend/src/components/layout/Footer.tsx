import { StyleSheet, Text, View } from 'react-native';

import { useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, layout, spacing } from '@/theme';

export function Footer() {
    const { gutter } = useResponsive();
    const currentYear = new Date().getFullYear();

    return (
        <View style={[styles.footer, { paddingHorizontal: gutter }]}>
            <View style={styles.container}>
                <Text style={styles.text}>© {currentYear} José Astorga Varas</Text>
                <Text style={styles.text}>Hecho con React Native, Expo y Spring Boot</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    footer: {
        width: '100%',
        backgroundColor: colors.background,
    },
    container: {
        width: '100%',
        maxWidth: layout.maxWidth,
        alignSelf: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: spacing.sm,
        paddingVertical: 28,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    text: {
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 14,
    },
});
