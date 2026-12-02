import { useEffect, useState } from 'react';
import { Platform, useWindowDimensions } from 'react-native';

import { gutter } from '@/theme';

const isWeb = Platform.OS === 'web';

// Puntos de quiebre compartidos por todas las secciones.
export function useResponsive() {
    const windowSize = useWindowDimensions();

    // En web el HTML estático se genera sin conocer la pantalla. Si el primer
    // render del cliente usara el ancho real, React conservaría los estilos del
    // servidor al hidratar. Por eso el primer render repite los valores del
    // servidor y, tras hidratar, se vuelve a renderizar con el tamaño real.
    const [hydrated, setHydrated] = useState(!isWeb);

    useEffect(() => {
        if (isWeb) {
            // Un único render extra tras hidratar, a propósito.
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setHydrated(true);
        }
    }, []);

    const width = hydrated ? windowSize.width : 0;
    const height = hydrated ? windowSize.height : 0;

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
