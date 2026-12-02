import type { PropsWithChildren } from 'react';

import { duskCss } from '@/theme';

// En web el texto se rellena con el degradado de atardecer.
export function GradientText({ children }: PropsWithChildren) {
    return (
        <span
            style={{
                backgroundImage: duskCss,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                WebkitTextFillColor: 'transparent',
                paddingBottom: '0.08em',
            }}
        >
            {children}
        </span>
    );
}
