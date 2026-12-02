import { LinearGradient } from 'expo-linear-gradient';
import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import { dusk } from '@/theme';

type DuskGradientProps = PropsWithChildren<{
    style?: StyleProp<ViewStyle>;
    vertical?: boolean;
}>;

// Relleno con el degradado de atardecer (naranja, rosa, violeta, cobalto).
export function DuskGradient({ children, style, vertical }: DuskGradientProps) {
    return (
        <LinearGradient
            colors={dusk.colors}
            locations={dusk.locations}
            start={vertical ? { x: 0.5, y: 0 } : { x: 0, y: 0.5 }}
            end={vertical ? { x: 0.5, y: 1 } : { x: 1, y: 0.5 }}
            style={style}
        >
            {children}
        </LinearGradient>
    );
}
