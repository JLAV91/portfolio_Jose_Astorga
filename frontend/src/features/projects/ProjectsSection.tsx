import { StyleSheet, Text, View } from 'react-native';

import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { colors, fonts, spacing } from '@/theme';

import { projects } from './data';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
    return (
        <SectionContainer flushTop>
            <SectionTitle
                title="Proyectos"
                description="Productos propios de punta a punta: app, API y base de datos."
            />

            <View style={styles.list}>
                {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </View>

            <Text style={styles.note}>
                Las pantallas de FinTrack son ilustrativas, con montos de ejemplo.
            </Text>
        </SectionContainer>
    );
}

const styles = StyleSheet.create({
    list: {
        gap: spacing.lg,
    },
    note: {
        marginTop: spacing.md,
        color: colors.textMuted,
        fontFamily: fonts.body,
        fontSize: 14,
    },
});
