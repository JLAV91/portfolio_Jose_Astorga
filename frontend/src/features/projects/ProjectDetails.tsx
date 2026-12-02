import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Footer } from '@/components/layout/Footer';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { Button } from '@/components/ui/Button';
import { PageMetadata } from '@/components/ui/PageMetadata';
import { TechnologyTags } from '@/components/ui/TechnologyTags';
import { clamp, useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, radius, spacing } from '@/theme';

import { ProjectMockup } from './ProjectMockups';
import type { Project } from './types';

type ProjectDetailsProps = {
    project: Project | undefined;
};

export function ProjectDetails({ project }: ProjectDetailsProps) {
    const { width, isDesktop } = useResponsive();
    const titleSize = clamp(38, width * 0.07, 104);
    const titleStyle = [
        styles.title,
        { fontSize: titleSize, lineHeight: titleSize * 0.98, letterSpacing: -titleSize * 0.05 },
    ];

    return (
        <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
            <PageMetadata
                title={
                    project
                        ? `${project.title} | José Astorga Varas`
                        : 'Proyecto no encontrado | José Astorga Varas'
                }
                description={
                    project?.shortDescription ??
                    'Consulta los proyectos del portafolio de José Astorga Varas.'
                }
            />

            <SectionContainer>
                <Link href="/" style={styles.backLink}>
                    ← Volver al portafolio
                </Link>

                {project ? (
                    <View style={styles.content}>
                        <Text style={styles.category}>{project.category}</Text>
                        <Text accessibilityRole="header" style={titleStyle}>
                            {project.title}
                        </Text>
                        <Text style={styles.summary}>{project.shortDescription}</Text>

                        {project.demoUrl && (
                            <View style={styles.actions}>
                                <Button
                                    label={`Visitar ${project.demoUrl.replace('https://', '')} ↗`}
                                    variant="hot"
                                    href={project.demoUrl}
                                    external
                                />
                            </View>
                        )}

                        <View style={[styles.body, isDesktop && styles.bodyRow]}>
                            <View style={styles.column}>
                                <View style={styles.card}>
                                    <Text accessibilityRole="header" style={styles.subtitle}>
                                        Sobre el proyecto
                                    </Text>
                                    <Text style={styles.description}>{project.description}</Text>
                                </View>

                                {!!project.technologies?.length && (
                                    <View style={styles.card}>
                                        <Text accessibilityRole="header" style={styles.subtitle}>
                                            Tecnologías
                                        </Text>
                                        <TechnologyTags technologies={project.technologies} />
                                    </View>
                                )}
                            </View>

                            <View style={[styles.card, styles.stage]}>
                                <ProjectMockup preview={project.preview} active />
                            </View>
                        </View>
                    </View>
                ) : (
                    <View style={styles.content}>
                        <Text accessibilityRole="header" style={titleStyle}>
                            Proyecto no encontrado
                        </Text>
                        <Text style={styles.description}>
                            No encontramos un proyecto con esta dirección. Puedes volver
                            al portafolio para consultar los proyectos disponibles.
                        </Text>
                    </View>
                )}
            </SectionContainer>

            <Footer />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    page: {
        flex: 1,
        backgroundColor: colors.background,
    },
    backLink: {
        alignSelf: 'flex-start',
        marginBottom: spacing.xl,
        paddingVertical: spacing.sm,
        color: colors.orange,
        fontFamily: fonts.bodyBold,
        fontSize: 15,
    },
    content: {
        gap: spacing.lg,
    },
    category: {
        color: colors.textMuted,
        fontFamily: fonts.code,
        fontSize: 13,
    },
    title: {
        color: colors.text,
        fontFamily: fonts.display,
    },
    summary: {
        maxWidth: 720,
        color: colors.textSoft,
        fontFamily: fonts.body,
        fontSize: 20,
        lineHeight: 31,
    },
    actions: {
        flexDirection: 'row',
    },
    body: {
        gap: spacing.md,
        marginTop: spacing.md,
    },
    bodyRow: {
        flexDirection: 'row',
    },
    column: {
        flex: 1,
        gap: spacing.md,
    },
    card: {
        gap: spacing.md,
        padding: 28,
        borderRadius: radius.xl,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    stage: {
        flex: 1,
        minHeight: 460,
        alignItems: 'center',
        justifyContent: 'center',
    },
    subtitle: {
        color: colors.text,
        fontFamily: fonts.heading,
        fontSize: 20,
        letterSpacing: -0.5,
    },
    description: {
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 17,
        lineHeight: 28,
    },
});
