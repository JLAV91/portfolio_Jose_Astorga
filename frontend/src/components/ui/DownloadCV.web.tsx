import { useState, type CSSProperties } from 'react';

import { colors, fonts, radius } from '@/theme';

type DownloadCVProps = {
    label?: string;
    compact?: boolean;
};

export function DownloadCV({ label = 'Descargar CV ↓', compact }: DownloadCVProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <a
            href="/Jose-Astorga-CV.pdf"
            download="Jose-Astorga-CV.pdf"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                ...buttonStyle,
                padding: compact ? '0 16px' : '0 22px',
                backgroundColor: hovered
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'rgba(255, 255, 255, 0.05)',
                transform: hovered ? 'translateY(-2px)' : 'none',
            }}
        >
            {label}
        </a>
    );
}

const buttonStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    minHeight: 46,
    border: `1px solid ${colors.border}`,
    borderRadius: radius.md,
    color: colors.text,
    fontFamily: fonts.bodyBold,
    fontSize: 15,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    transition: 'transform 200ms, background-color 200ms',
};
