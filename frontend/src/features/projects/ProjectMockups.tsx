import { Platform, StyleSheet, Text, View } from 'react-native';

import { DuskGradient } from '@/components/ui/DuskGradient';
import { colors, fonts } from '@/theme';

import type { ProjectPreview } from './types';

type MockupProps = {
    active?: boolean;
};

const transition = Platform.select({
    web: {
        transitionProperty: 'transform',
        transitionDuration: '600ms',
        transitionTimingFunction: 'cubic-bezier(.2,.8,.2,1)',
    } as object,
    default: {},
});

const budgets = [
    { label: 'Arriendo', value: '78%', width: '78%', color: colors.orange },
    { label: 'Supermercado', value: '54%', width: '54%', color: colors.rose },
    { label: 'Transporte', value: '31%', width: '31%', color: colors.violet },
    { label: 'Deuda tarjeta', value: '2 de 6 cuotas', width: '33%', color: colors.cobalt },
] as const;

// Pantalla ilustrativa de FinTrack, con montos de ejemplo.
export function PhoneMockup({ active }: MockupProps) {
    return (
        <View
            accessibilityLabel="Vista ilustrativa de FinTrack"
            style={[
                styles.phone,
                transition,
                { transform: active ? [{ translateY: -6 }] : [{ rotate: '-4deg' }] },
            ]}
        >
            <View style={styles.statusBar}>
                <Text style={styles.statusText}>9:41</Text>
                <Text style={styles.statusText}>FinTrack</Text>
            </View>

            <DuskGradient style={styles.balance}>
                <Text style={styles.balanceLabel}>Disponible este mes</Text>
                <Text style={styles.balanceValue}>$ 482.300</Text>
            </DuskGradient>

            {budgets.map((budget) => (
                <View key={budget.label} style={styles.budget}>
                    <View style={styles.budgetRow}>
                        <Text style={styles.budgetText}>{budget.label}</Text>
                        <Text style={styles.budgetText}>{budget.value}</Text>
                    </View>
                    <View style={styles.track}>
                        <View
                            style={[
                                styles.fill,
                                { width: budget.width, backgroundColor: budget.color },
                            ]}
                        />
                    </View>
                </View>
            ))}
        </View>
    );
}

// Navegador con el endpoint real del backend del portafolio.
export function BrowserMockup({ active }: MockupProps) {
    return (
        <View
            style={[
                styles.browser,
                transition,
                { transform: active ? [{ translateY: -6 }] : [{ rotate: '2deg' }] },
            ]}
        >
            <View style={styles.browserBar}>
                <View style={styles.light} />
                <View style={styles.light} />
                <View style={styles.light} />
                <Text numberOfLines={1} style={styles.url}>GET /api/v1/projects</Text>
            </View>

            <View style={styles.browserBody}>
                <View style={styles.miniHero}>
                    <Text style={styles.miniHeroText}>José Astorga</Text>
                </View>

                <View style={styles.code}>
                    <Text style={styles.codeText}>
                        <Text style={styles.comment}>{'// ProjectController.java\n'}</Text>
                        <Text style={styles.keyword}>@GetMapping</Text>
                        {'\n'}
                        {'ResponseEntity<List<ProjectResponse>> findAll() {\n'}
                        {'  '}
                        <Text style={styles.keyword}>return</Text>
                        {' ResponseEntity.ok(service.findAll());\n}'}
                    </Text>
                </View>
            </View>
        </View>
    );
}

export function ProjectMockup({ preview, active }: MockupProps & { preview: ProjectPreview }) {
    return preview === 'mobile'
        ? <PhoneMockup active={active} />
        : <BrowserMockup active={active} />;
}

const styles = StyleSheet.create({
    phone: {
        width: 220,
        height: 440,
        gap: 10,
        paddingVertical: 14,
        paddingHorizontal: 12,
        borderRadius: 38,
        borderWidth: 7,
        borderColor: '#23264f',
        backgroundColor: '#05061a',
        boxShadow: '0 40px 80px -30px rgba(0, 0, 0, 0.9)',
    },
    statusBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 6,
    },
    statusText: {
        color: colors.text,
        fontFamily: fonts.bodyBold,
        fontSize: 11,
    },
    balance: {
        padding: 14,
        borderRadius: 18,
    },
    balanceLabel: {
        color: '#ffffff',
        opacity: 0.85,
        fontFamily: fonts.bodyMedium,
        fontSize: 11,
    },
    balanceValue: {
        marginTop: 2,
        color: '#ffffff',
        fontFamily: fonts.display,
        fontSize: 22,
        letterSpacing: -0.8,
    },
    budget: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 14,
        backgroundColor: colors.surface,
    },
    budgetRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    budgetText: {
        color: colors.text,
        fontFamily: fonts.bodyMedium,
        fontSize: 12,
    },
    track: {
        height: 6,
        borderRadius: 6,
        overflow: 'hidden',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
    },
    fill: {
        height: '100%',
        borderRadius: 6,
    },
    browser: {
        width: '100%',
        maxWidth: 440,
        overflow: 'hidden',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#2a2d5c',
        backgroundColor: '#05061a',
        boxShadow: '0 40px 80px -30px rgba(0, 0, 0, 0.9)',
    },
    browserBar: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    light: {
        width: 9,
        height: 9,
        borderRadius: 5,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
    },
    url: {
        flex: 1,
        marginLeft: 10,
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        color: colors.textMuted,
        fontFamily: fonts.code,
        fontSize: 11,
    },
    browserBody: {
        gap: 12,
        padding: 18,
    },
    miniHero: {
        height: 56,
        justifyContent: 'flex-end',
        paddingHorizontal: 12,
        paddingBottom: 8,
        borderRadius: 12,
        backgroundColor: '#2a1a4d',
    },
    miniHeroText: {
        color: colors.text,
        fontFamily: fonts.display,
        fontSize: 18,
        letterSpacing: -0.7,
    },
    code: {
        paddingVertical: 12,
        paddingHorizontal: 14,
        borderRadius: 12,
        backgroundColor: '#0b0c24',
    },
    codeText: {
        color: '#c9cbe8',
        fontFamily: fonts.code,
        fontSize: 12,
        lineHeight: 20,
    },
    comment: {
        color: '#6f73a3',
    },
    keyword: {
        color: colors.rose,
    },
});
