import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { SectionContainer } from '@/components/layout/SectionContainer';
import { Button } from '@/components/ui/Button';
import { DownloadCV } from '@/components/ui/DownloadCV';
import { GradientText } from '@/components/ui/GradientText';
import { clamp, useResponsive } from '@/hooks/useResponsive';
import { colors, fonts, spacing } from '@/theme';

import { contact } from './data';

export function ContactSection() {
    const { width } = useResponsive();
    const [mailHovered, setMailHovered] = useState(false);
    const titleSize = clamp(44, width * 0.09, 150);
    const mailSize = clamp(18, width * 0.026, 36);

    return (
        <View style={styles.wrapper}>
            <LinearGradient
                colors={['rgba(255, 61, 127, 0)', 'rgba(255, 61, 127, 0.14)', 'rgba(61, 90, 254, 0.16)']}
                locations={[0, 0.7, 1]}
                style={StyleSheet.absoluteFill}
            />

            <SectionContainer>
                <Text
                    accessibilityRole="header"
                    style={[
                        styles.title,
                        {
                            fontSize: titleSize,
                            lineHeight: titleSize * 0.92,
                            letterSpacing: -titleSize * 0.06,
                        },
                    ]}
                >
                    Hablemos de{'\n'}
                    <GradientText>tu próximo proyecto.</GradientText>
                </Text>

                <Link href={`mailto:${contact.email}`} asChild>
                    <Pressable
                        accessibilityRole="link"
                        onHoverIn={() => setMailHovered(true)}
                        onHoverOut={() => setMailHovered(false)}
                        style={styles.mailLink}
                    >
                        <Text
                            style={[
                                styles.mail,
                                { fontSize: mailSize, lineHeight: mailSize * 1.25 },
                                mailHovered && styles.mailHovered,
                            ]}
                        >
                            {contact.email}
                        </Text>
                    </Pressable>
                </Link>

                <View style={styles.actions}>
                    <Button
                        label="LinkedIn ↗"
                        variant="hot"
                        href={`https://www.linkedin.com/in/${contact.linkedinUsername}`}
                        external
                    />
                    {contact.githubUsername && (
                        <Button
                            label="GitHub ↗"
                            href={`https://github.com/${contact.githubUsername}`}
                            external
                        />
                    )}
                    <DownloadCV />
                </View>
            </SectionContainer>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        position: 'relative',
        overflow: 'hidden',
    },
    title: {
        color: colors.text,
        fontFamily: fonts.display,
    },
    mailLink: {
        alignSelf: 'flex-start',
        maxWidth: '100%',
        marginTop: 32,
        paddingBottom: 6,
        borderBottomWidth: 3,
        borderBottomColor: colors.rose,
    },
    mail: {
        color: colors.text,
        fontFamily: fonts.heading,
        letterSpacing: -0.8,
    },
    mailHovered: {
        color: colors.orange,
    },
    actions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginTop: spacing.xl - 4,
    },
});
