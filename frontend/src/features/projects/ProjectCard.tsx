import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { TechnologyTags } from '@/components/ui/TechnologyTags';
import { clamp, useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, radius, spacing } from '@/theme';

import { ProjectMockup } from './ProjectMockups';
import type { Project } from './types';

type ProjectCardProps = {
    project: Project;
    index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
    const { width, isDesktop } = useResponsive();
    const [hovered, setHovered] = useState(false);
    const titleSize = clamp(30, width * 0.036, 52);

    return (
        <Link
            href={{ pathname: '/projects/[slug]', params: { slug: project.slug } }}
            asChild
        >
            <Pressable
                accessibilityRole="link"
                accessibilityLabel={`Ver proyecto ${project.title}`}
                onHoverIn={() => setHovered(true)}
                onHoverOut={() => setHovered(false)}
                onFocus={() => setHovered(true)}
                onBlur={() => setHovered(false)}
                style={StyleSheet.flatten([styles.card, hovered && styles.cardHovered])}
            >
                <LinearGradient
                    colors={
                        project.preview === 'mobile'
                            ? [colors.surface, '#171c56']
                            : [colors.surface, '#2b1a48']
                    }
                    start={{ x: 0, y: 1 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                />

                <View style={[styles.layout, isDesktop && styles.layoutRow]}>
                    <View style={styles.copy}>
                        <Text style={styles.category}>
                            {String(index + 1).padStart(2, '0')} · {project.category}
                            {project.demoUrl ? ` · ${project.demoUrl.replace('https://', '')}` : ''}
                        </Text>
                        <Text
                            accessibilityRole="header"
                            style={[
                                styles.title,
                                {
                                    fontSize: titleSize,
                                    lineHeight: titleSize * 1.02,
                                    letterSpacing: -titleSize * 0.05,
                                },
                            ]}
                        >
                            {project.title}
                        </Text>
                        <Text style={styles.description}>{project.shortDescription}</Text>

                        {!!project.technologies?.length && (
                            <TechnologyTags technologies={project.technologies} />
                        )}

                        <Text style={[styles.more, hovered && styles.moreHovered]}>
                            Ver proyecto →
                        </Text>
                    </View>

                    <View style={styles.stage}>
                        <ProjectMockup preview={project.preview} active={hovered} />
                    </View>
                </View>
            </Pressable>
        </Link>
    );
}

const styles = StyleSheet.create({
    card: {
        overflow: 'hidden',
        borderRadius: radius.xxl,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    cardHovered: {
        borderColor: colors.borderStrong,
    },
    layout: {
        gap: spacing.xl,
        padding: 28,
    },
    layoutRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 48,
    },
    copy: {
        flex: 1,
        gap: spacing.md,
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
    description: {
        maxWidth: 460,
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 17,
        lineHeight: 27,
    },
    more: {
        marginTop: spacing.sm,
        color: colors.text,
        fontFamily: fonts.bodyBold,
        fontSize: 15,
    },
    moreHovered: {
        color: colors.orange,
    },
    stage: {
        flex: 1,
        minHeight: 380,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
