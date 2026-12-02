import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts, spacing } from '@/theme';

type TechnologyTagsProps = {
    technologies: string[];
};

export function TechnologyTags({ technologies }: TechnologyTagsProps) {
    return (
        <View style={styles.container}>
            {technologies.map((technology) => (
                <View key={technology} style={styles.tag}>
                    <Text style={styles.text}>{technology}</Text>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },
    tag: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 10,
    },
    text: {
        color: colors.text,
        fontFamily: fonts.code,
        fontSize: 13,
        lineHeight: 16,
    },
});
