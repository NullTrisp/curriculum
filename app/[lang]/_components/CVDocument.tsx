import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image, Font } from '@react-pdf/renderer';
import { Dictionary } from '../dictionaries';

const styles = StyleSheet.create({
    page: {
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        padding: 30,
        fontFamily: 'Helvetica',
    },
    header: {
        flexDirection: 'row',
        marginBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#334155',
        paddingBottom: 20,
    },
    headerLeft: {
        width: '30%',
    },
    headerRight: {
        width: '70%',
        paddingLeft: 20,
        justifyContent: 'center',
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        objectFit: 'cover',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 5,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 14,
        color: '#3b82f6',
        fontFamily: 'Courier',
        marginBottom: 10,
    },
    summary: {
        fontSize: 10,
        color: '#475569',
        marginBottom: 10,
        lineHeight: 1.5,
    },
    section: {
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 10,
        textTransform: 'uppercase',
        backgroundColor: '#f1f5f9',
        padding: 5,
        borderLeftWidth: 3,
        borderLeftColor: '#3b82f6',
        fontFamily: 'Courier',
    },
    experienceItem: {
        marginBottom: 10,
    },
    jobHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 2,
    },
    jobTitle: {
        fontSize: 11,
        fontWeight: 'bold',
    },
    jobDate: {
        fontSize: 10,
        color: '#64748b',
        fontFamily: 'Courier',
    },
    jobCompany: {
        fontSize: 10,
        color: '#3b82f6',
        marginBottom: 4,
        fontFamily: 'Courier',
    },
    jobDesc: {
        fontSize: 9,
        lineHeight: 1.4,
        color: '#334155',
    },
    projectItem: {
        marginBottom: 10,
        padding: 8,
        backgroundColor: '#f8fafc',
    },
    projectTitle: {
        fontSize: 11,
        fontWeight: 'bold',
        marginBottom: 2,
    },
    projectDesc: {
        fontSize: 9,
        color: '#475569',
        marginBottom: 4,
    },
    techStack: {
        flexDirection: 'row',
        gap: 5,
    },
    techBadge: {
        fontSize: 8,
        fontFamily: 'Courier',
        backgroundColor: '#e2e8f0',
        padding: '2 4',
        borderRadius: 2,
    },
    footer: {
        position: 'absolute',
        bottom: 30,
        left: 30,
        right: 30,
        textAlign: 'center',
        fontSize: 8,
        color: '#94a3b8',
        borderTopWidth: 1,
        borderTopColor: '#e2e8f0',
        paddingTop: 10,
    },
});

interface CVDocumentProps {
    dictionary: Dictionary;
}

export const CVDocument = ({ dictionary }: CVDocumentProps) => (
    <Document>
        <Page size="A4" style={styles.page}>
            <View style={styles.header}>
                <View style={styles.headerRight}>
                    <Text style={styles.name}>Nicolás Calvache</Text>
                    <Text style={styles.title}>{dictionary.profile.position}</Text>
                    <Text style={styles.summary}>{dictionary.profile.description}</Text>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{dictionary.experience.title}</Text>
                {dictionary.experience.experiences.map((exp: any, index: number) => (
                    <View key={index} style={styles.experienceItem}>
                        <View style={styles.jobHeader}>
                            <Text style={styles.jobTitle}>{exp.title}</Text>
                            <Text style={styles.jobDate}>{exp.date}</Text>
                        </View>
                        <Text style={styles.jobCompany}>{exp.company} | {exp.location}</Text>
                        <Text style={styles.jobDesc}>{exp.description}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Projects</Text>

                <View style={styles.projectItem}>
                    <Text style={styles.projectTitle}>Quantum_Dashboard</Text>
                    <Text style={styles.projectDesc}>
                        A real-time analytics engine processing 10k events/sec. Features complex data visualization modules built with D3.js and WebGL.
                    </Text>
                    <View style={styles.techStack}>
                        <Text style={styles.techBadge}>REACT.JS</Text>
                        <Text style={styles.techBadge}>REDIS</Text>
                        <Text style={styles.techBadge}>WASM</Text>
                    </View>
                </View>

                <View style={styles.projectItem}>
                    <Text style={styles.projectTitle}>Vault_Guardian</Text>
                    <Text style={styles.projectDesc}>
                        End-to-end encrypted file storage system leveraging IPFS. Implements AES-256 encryption for secure enterprise data transfer.
                    </Text>
                    <View style={styles.techStack}>
                        <Text style={styles.techBadge}>GOLANG</Text>
                        <Text style={styles.techBadge}>IPFS</Text>
                        <Text style={styles.techBadge}>RUST</Text>
                    </View>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Skills & Info</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <View style={{ width: '48%' }}>
                        <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 5 }}>{dictionary.profile.coreStack}</Text>
                        <Text style={{ fontSize: 9, fontFamily: 'Courier' }}>{dictionary.profile.coreStackTechs}</Text>
                    </View>
                    <View style={{ width: '48%' }}>
                        <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 5 }}>Online</Text>
                        <Text style={{ fontSize: 9, color: '#3b82f6' }}>github.com/NullTrisp</Text>
                        <Text style={{ fontSize: 9, color: '#3b82f6' }}>linkedin.com/in/nicolás-calvache</Text>
                    </View>
                </View>
            </View>

            <View style={styles.footer}>
                <Text>Generated by Nicolás Calvache | {new Date().getFullYear()} All Rights Reserved</Text>
            </View>
        </Page>
    </Document>
);
