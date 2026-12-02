import { useWindowDimensions } from 'react-native';

import { gutter } from '@/theme';

// Puntos de quiebre compartidos por todas las secciones.
export function useResponsive() {
    const { width, height } = useWindowDimensions();

    return {
        width,
        height,
        gutter: gutter(width),
        isPhone: width < 640,
        isTablet: width >= 640 && width < 980,
        isDesktop: width >= 980,
    };
}

// Equivalente a clamp() de CSS.
export function clamp(min: number, value: number, max: number) {
    return Math.min(max, Math.max(min, value));
}
