import { StyleSheet, Text, View } from 'react-native';

import { clamp, useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, spacing } from '@/theme';

type SectionTitleProps = {
    title: string;
    description?: string;
};

export function SectionTitle({ title, description }: SectionTitleProps) {
    const { width } = useResponsive();
    const size = clamp(34, width * 0.05, 72);

    return (
        <View style={styles.container}>
            <Text
                accessibilityRole="header"
                style={[
                    styles.title,
                    {
                        fontSize: size,
                        lineHeight: size * 1.02,
                        letterSpacing: -size * 0.05,
                    },
                ]}
            >
                {title}
            </Text>

            {description && (
                <Text style={styles.description}>{description}</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        columnGap: spacing.xl,
        rowGap: spacing.md,
        marginBottom: spacing.xl,
    },
    title: {
        color: colors.text,
        fontFamily: fonts.display,
    },
    description: {
        maxWidth: 420,
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 17,
        lineHeight: 27,
    },
});
