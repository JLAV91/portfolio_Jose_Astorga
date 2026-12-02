import { useRef } from 'react';
import type { ComponentType } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { PageMetadata } from '@/components/ui/PageMetadata';
import { AboutSection } from '@/features/about/AboutSection';
import { ContactSection } from '@/features/contact/ContactSection';
import { EducationSection } from '@/features/education/EducationSection';
import { ExperienceSection } from '@/features/experience/ExperienceSection';
import { HeroSection } from '@/features/home/HeroSection';
import { TechnologyStrip } from '@/features/home/TechnologyStrip';
import { ProjectsSection } from '@/features/projects/ProjectsSection';
import { colors } from '@/theme';
import type { SectionId } from '@/types/navigation';

type HomeSection = {
  id: SectionId;
  component: ComponentType;
};

const sections: HomeSection[] = [
  { id: 'about', component: AboutSection },
  { id: 'projects', component: ProjectsSection },
  { id: 'experience', component: ExperienceSection },
  { id: 'education', component: EducationSection },
  { id: 'contact', component: ContactSection },
];

export default function HomeScreen() {
  const scrollRef = useRef<ScrollView>(null);
  const sectionPositions = useRef<Partial<Record<SectionId, number>>>({});

  function scrollToSection(section: SectionId) {
    const position = section === 'home' ? 0 : sectionPositions.current[section];

    if (position === undefined) {
      return;
    }

    scrollRef.current?.scrollTo({ y: position, animated: true });
  }

  return (
    <View style={styles.page}>
      <PageMetadata
        title="José Astorga Varas | Software Developer"
        description="Portafolio de José Astorga Varas, desarrollador Full Stack en Santiago. Backend con Java 21 y Spring Boot, web y aplicaciones móviles."
      />

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <HeroSection onNavigate={scrollToSection} />
        <TechnologyStrip />

        {sections.map(({ id, component: Section }) => (
          <View
            key={id}
            nativeID={id}
            onLayout={(event) => {
              sectionPositions.current[id] = event.nativeEvent.layout.y;
            }}
          >
            <Section />
          </View>
        ))}

        <Footer />
      </ScrollView>

      <Header onNavigate={scrollToSection} />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
});
