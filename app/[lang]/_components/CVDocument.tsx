import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image, Font, Link } from '@react-pdf/renderer';
import { Dictionary } from '../dictionaries';

const styles = StyleSheet.create({
    page: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        fontFamily: 'Helvetica',
    },
    sidebar: {
        width: '35%',
        backgroundColor: '#f8fafc', // Slate 50
        padding: 20,
        borderRightWidth: 1,
        borderRightColor: '#e2e8f0', // Slate 200
    },
    mainContent: {
        width: '65%',
        padding: 30,
        paddingTop: 30,
    },
    // Sidebar Styles
    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        objectFit: 'cover',
        marginBottom: 20,
        alignSelf: 'center',
        borderWidth: 3,
        borderColor: '#3b82f6', // Blue 500
    },
    sidebarSection: {
        marginBottom: 20,
    },
    sidebarTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#1e293b', // Slate 800
        textTransform: 'uppercase',
        marginBottom: 10,
        borderBottomWidth: 2,
        borderBottomColor: '#cbd5e1', // Slate 300
        paddingBottom: 4,
    },
    sidebarText: {
        fontSize: 10,
        color: '#475569', // Slate 600
        marginBottom: 4,
        lineHeight: 1.4,
    },
    sidebarLabel: {
        fontSize: 9,
        fontWeight: 'bold',
        color: '#64748b', // Slate 500
        marginTop: 6,
    },
    skillBadge: {
        fontSize: 9,
        backgroundColor: '#e2e8f0', // Slate 200
        color: '#334155',
        padding: '4 8',
        borderRadius: 4,
        marginBottom: 6,
        marginRight: 6,
        alignSelf: 'flex-start',
    },
    skillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    contactLink: {
        fontSize: 10,
        color: '#3b82f6',
        marginBottom: 4,
        textDecoration: 'none',
    },

    // Main Content Styles
    name: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#0f172a', // Slate 900
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        color: '#3b82f6', // Blue 500
        marginBottom: 2,
        fontWeight: 'medium',
    },
    focus: {
        fontSize: 12,
        color: '#64748b', // Slate 500
        marginBottom: 15,
        fontStyle: 'italic',
    },
    summaryConfig: {
        fontSize: 10,
        color: '#334155', // Slate 700
        lineHeight: 1.6,
        marginBottom: 25,
        backgroundColor: '#f1f5f9',
        padding: 10,
        borderRadius: 4,
        borderLeftWidth: 4,
        borderLeftColor: '#3b82f6',
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1e293b',
        textTransform: 'uppercase',
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        paddingBottom: 5,
        marginTop: 10,
    },
    experienceItem: {
        marginBottom: 20,
    },
    expHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 4,
    },
    expTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#0f172a',
    },
    expDate: {
        fontSize: 10,
        color: '#64748b',
        fontFamily: 'Helvetica-Oblique',
    },
    expCompany: {
        fontSize: 11,
        color: '#3b82f6',
        marginBottom: 6,
        fontWeight: 'medium',
    },
    companyLocation: {
        color: '#94a3b8',
        fontSize: 10,
    },
    expDesc: {
        fontSize: 10,
        color: '#334155',
        lineHeight: 1.5,
        marginBottom: 2,
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        fontSize: 8,
        color: '#94a3b8',
    },
});

interface CVDocumentProps {
    dictionary: Dictionary;
}

export const CVDocument = ({ dictionary }: CVDocumentProps) => (
    <Document>
        <Page size="A4" style={styles.page}>
            <View style={styles.sidebar}>
                <Image
                    style={styles.profileImage}
                    source={typeof window !== 'undefined' ? `${window.location.origin}/profile.jpg` : undefined}
                />

                <View style={styles.sidebarSection}>
                    <Text style={styles.sidebarTitle}>{dictionary.profile.contactLabel}</Text>
                    <Text style={styles.sidebarLabel}>{dictionary.profile.locationLabel}</Text>
                    <Text style={styles.sidebarText}>{dictionary.profile.location}</Text>

                    <Text style={styles.sidebarLabel}>Online</Text>
                    <Link style={styles.contactLink} href={dictionary.data.github}>{dictionary.data.github}</Link>
                    <Link style={styles.contactLink} href={dictionary.data.linkedin}>{dictionary.data.linkedin}</Link>
                </View>

                <View style={styles.sidebarSection}>
                    <Text style={styles.sidebarTitle}>{dictionary.profile.informationLabel}</Text>
                    <Text style={styles.sidebarLabel}>{dictionary.profile.yearsActiveLabel}</Text>
                    <Text style={styles.sidebarText}>{dictionary.profile.yearsActive}</Text>

                    <Text style={styles.sidebarLabel}>{dictionary.profile.languagesLabel}</Text>
                    <Text style={styles.sidebarText}>{dictionary.profile.languages}</Text>
                </View>

                <View style={styles.sidebarSection}>
                    <Text style={styles.sidebarTitle}>{dictionary.profile.coreStack}</Text>
                    <Text style={styles.sidebarText}>{dictionary.profile.coreStackTechs}</Text>
                </View>

                <View style={styles.sidebarSection}>
                    <Text style={styles.sidebarTitle}>{dictionary.education.academicTitle}</Text>
                    {dictionary.education.academic.map((edu: any, index: number) => (
                        <View key={index} style={{ marginBottom: 12 }}>
                            <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#334155' }}>{edu.degree}</Text>
                            <Text style={{ fontSize: 9, color: '#3b82f6' }}>{edu.almaMater}</Text>
                            <Text style={{ fontSize: 9, color: '#64748b' }}>{edu.date} {edu.location ? `| ${edu.location}` : ''}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.sidebarSection}>
                    <Text style={styles.sidebarTitle}>{dictionary.education.certificationsTitle}</Text>
                    {dictionary.education.certifications.map((edu: any, index: number) => (
                        <View key={index} style={{ marginBottom: 12 }}>
                            <Text style={{ fontSize: 10, fontWeight: 'bold', color: '#334155' }}>{edu.degree}</Text>
                            <Text style={{ fontSize: 9, color: '#3b82f6' }}>{edu.almaMater}</Text>
                            <Text style={{ fontSize: 9, color: '#64748b' }}>{edu.date} {edu.location ? `| ${edu.location}` : ''}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.sidebarSection}>
                    <Text style={styles.sidebarTitle}>{dictionary.skills.title}</Text>
                    {dictionary.skills.categories.map((category: { name: string, items: string[] }, catIndex: number) => (
                        <View key={catIndex} style={{ marginBottom: 10 }}>
                            <Text style={styles.sidebarLabel}>{category.name}</Text>
                            <View style={styles.skillsContainer}>
                                {category.items.map((skill: string, index: number) => (
                                    <Text key={index} style={styles.skillBadge}>{skill}</Text>
                                ))}
                            </View>
                        </View>
                    ))}
                </View>
            </View>

            <View style={styles.mainContent}>
                <View style={{ marginBottom: 20 }}>
                    <Text style={styles.name}>Nicolás Calvache</Text>
                    <Text style={styles.title}>{dictionary.profile.position}</Text>
                    <Text style={styles.focus}>{dictionary.profile.focus}</Text>
                </View>

                <Text style={styles.summaryConfig}>{dictionary.profile.description}</Text>

                <View>
                    <Text style={styles.sectionTitle}>{dictionary.experience.title}</Text>
                    {dictionary.experience.experiences.map((exp: any, index: number) => (
                        <View key={index} style={styles.experienceItem}>
                            <View style={styles.expHeader}>
                                <Text style={styles.expTitle}>{exp.title}</Text>
                                <Text style={styles.expDate}>{exp.date}</Text>
                            </View>
                            <Text style={styles.expCompany}>
                                {exp.company} <Text style={styles.companyLocation}>| {exp.location}</Text>
                            </Text>
                            <View>
                                {exp.description ? exp.description.replace(/<br\s*\/?>/gi, '\n').split('\n').filter((l: string) => l.trim().length > 0).map((line: string, i: number) => (
                                    <Text key={i} style={styles.expDesc}>• {line.trim()}</Text>
                                )) : null}
                            </View>
                        </View>
                    ))}
                </View>

                <Text style={styles.footer}>Nicolás Calvache | {new Date().getFullYear()}</Text>
            </View>
        </Page>
    </Document>
);
