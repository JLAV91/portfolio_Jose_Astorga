import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { useResponsive } from '@/hooks/useResponsive';
import { layout } from '@/theme';

type SectionContainerProps = PropsWithChildren<{
    style?: StyleProp<ViewStyle>;
    flushTop?: boolean;
}>;

export function SectionContainer({ children, style, flushTop }: SectionContainerProps) {
    const { gutter, width } = useResponsive();
    const vertical = Math.min(140, Math.max(72, width * 0.09));

    return (
        <View
            style={[
                styles.outer,
                {
                    paddingHorizontal: gutter,
                    paddingTop: flushTop ? 0 : vertical,
                    paddingBottom: vertical,
                },
                style,
            ]}
        >
            <View style={styles.inner}>{children}</View>
        </View>
    );
}

const styles = StyleSheet.create({
    outer: {
        width: '100%',
    },
    inner: {
        width: '100%',
        maxWidth: layout.maxWidth,
        alignSelf: 'center',
    },
});
