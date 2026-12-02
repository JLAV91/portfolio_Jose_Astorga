import type { PropsWithChildren } from 'react';
import { Text } from 'react-native';

import { colors } from '@/theme';

// En iOS y Android el texto toma el color rosa del degradado.
export function GradientText({ children }: PropsWithChildren) {
    return <Text style={{ color: colors.rose }}>{children}</Text>;
}
