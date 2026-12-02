import { StyleSheet, View } from 'react-native';

import { SectionContainer } from '@/components/layout/SectionContainer';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { spacing } from '@/theme';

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
        </SectionContainer>
    );
}

const styles = StyleSheet.create({
    list: {
        gap: spacing.lg,
    },
});
