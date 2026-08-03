import React from 'react';
import { Page, Text, View, Document, StyleSheet, Link, Font } from '@react-pdf/renderer';
import { Dictionary } from '../dictionaries';

Font.registerHyphenationCallback(word => [word]);

const styles = StyleSheet.create({
    page: {
        flexDirection: 'column',
        backgroundColor: '#FFFFFF',
        fontFamily: 'Helvetica',
        padding: 34,
        paddingBottom: 28,
    },
    header: {
        marginBottom: 12,
        alignItems: 'center',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000000',
        textTransform: 'uppercase',
        marginBottom: 5,
    },
    title: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom: 6,
    },
    contactInfo: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 9,
        color: '#000000',
    },
    contactSeparator: {
        marginHorizontal: 4,
        color: '#000000',
    },
    contactLink: {
        color: '#000000',
        textDecoration: 'none',
    },
    section: {
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#1e293b',
        textTransform: 'uppercase',
        marginBottom: 7,
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        paddingBottom: 4,
    },
    summaryText: {
        fontSize: 9.2,
        color: '#334155',
        lineHeight: 1.35,
    },
    experienceItem: {
        marginBottom: 9,
    },
    expHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 2,
    },
    expTitle: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#0f172a',
    },
    expDate: {
        fontSize: 9,
        color: '#64748b',
        fontFamily: 'Helvetica-Oblique',
    },
    expCompany: {
        fontSize: 9,
        color: '#3b82f6',
        marginBottom: 3,
    },
    companyLocation: {
        color: '#64748b',
    },
    expDesc: {
        fontSize: 9.2,
        color: '#334155',
        lineHeight: 1.3,
        marginBottom: 2,
    },
    eduItem: {
        marginBottom: 7,
    },
    eduHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 2,
    },
    eduDegree: {
        fontSize: 9.2,
        fontWeight: 'bold',
        color: '#0f172a',
        flex: 1,
        paddingRight: 15,
        lineHeight: 1.3,
    },
    eduDate: {
        fontSize: 9,
        color: '#64748b',
        fontFamily: 'Helvetica-Oblique',
        flexShrink: 0,
    },
    eduSchool: {
        fontSize: 9,
        color: '#475569',
    },
    skillRow: {
        marginBottom: 4,
    },
    skillCategoryName: {
        fontFamily: 'Helvetica-Bold',
        color: '#334155',
    },
    skillItemsText: {
        fontSize: 9.2,
        color: '#475569',
        lineHeight: 1.3,
    },
    footer: {
        position: 'absolute',
        bottom: 20,
        right: 40,
        fontSize: 8,
        color: '#94a3b8',
    },
});

function formatUrlDisplay(url: string): string {
    if (!url) return '';
    try {
        return decodeURI(url).replace(/^https?:\/\/(www\.)?/, '');
    } catch (e) {
        return url;
    }
}

function stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '');
}

function extractHref(html: string): string | null {
    const m = html.match(/<a[^>]+href=['"]([^'"]+)['"]/i);
    return m ? m[1] : null;
}

type Segment = { text: string; bold?: boolean; href?: string };

function parseHtmlDescription(html: string): Segment[][] {
    const normalized = html.replace(/<br\s*\/?>/gi, '\n');
    const lines = normalized.split('\n').filter(l => l.trim().length > 0);

    return lines.map(line => {
        const segments: Segment[] = [];
        const regex = /<strong>(.*?)<\/strong>|<a\s+href=['"]([^'"]+)['"][^>]*>(.*?)<\/a>|([^<]+)/gi;
        let match: RegExpExecArray | null;
        while ((match = regex.exec(line)) !== null) {
            if (match[1] !== undefined) {
                segments.push({ text: match[1], bold: true });
            } else if (match[2] !== undefined) {
                segments.push({ text: match[3], href: match[2] });
            } else if (match[4] !== undefined) {
                segments.push({ text: match[4] });
            }
        }
        return segments.length > 0 ? segments : [{ text: stripHtml(line) }];
    });
}

function renderParagraph(segments: Segment[], lineIndex: number) {
    return (
        <Text key={lineIndex} style={styles.expDesc}>
            {segments.map((seg, si) => {
                if (seg.href) {
                    return (
                        <Link key={si} src={seg.href} style={{ color: '#3b82f6', textDecoration: 'underline' }}>
                            {seg.text}
                        </Link>
                    );
                }
                if (seg.bold) {
                    return (
                        <Text key={si} style={{ fontFamily: 'Helvetica-Bold' }}>
                            {seg.text}
                        </Text>
                    );
                }
                return <Text key={si}>{seg.text}</Text>;
            })}
        </Text>
    );
}

function renderCompany(companyHtml: string, location: string) {
    const href = extractHref(companyHtml);
    const label = stripHtml(companyHtml);
    return (
        <Text style={styles.expCompany}>
            {href ? (
                <Link src={href} style={{ color: '#3b82f6', textDecoration: 'none' }}>{label}</Link>
            ) : (
                label
            )}
            {' '}<Text style={styles.companyLocation}>| {location}</Text>
        </Text>
    );
}

interface CVDocumentProps {
    dictionary: Dictionary;
}

export const CVDocument = ({ dictionary }: CVDocumentProps) => (
    <Document>
        <Page size="A4" style={styles.page}>

            <View style={styles.header}>
                <Text style={styles.name}>{dictionary.profile.name}</Text>
                <Text style={styles.title}>
                    {dictionary.profile.pdfHeadline}
                </Text>

                <View style={styles.contactInfo}>
                    <Text>{dictionary.profile.location}</Text>

                    <Text style={styles.contactSeparator}>|</Text>
                    <Link style={styles.contactLink} href={`tel:${dictionary.data.phone.replace(/\s/g, '')}`}>
                        {dictionary.data.phone}
                    </Link>

                    <Text style={styles.contactSeparator}>|</Text>
                    <Link style={styles.contactLink} href={`mailto:${dictionary.data.email}`}>
                        {dictionary.data.email}
                    </Link>

                    <Text style={styles.contactSeparator}>|</Text>
                    <Link style={styles.contactLink} href={dictionary.data.linkedin}>
                        {formatUrlDisplay(dictionary.data.linkedin)}
                    </Link>

                    <Text style={styles.contactSeparator}>|</Text>
                    <Link style={styles.contactLink} href={dictionary.data.github}>
                        {formatUrlDisplay(dictionary.data.github)}
                    </Link>

                    <Text style={styles.contactSeparator}>|</Text>
                    <Link style={styles.contactLink} href={dictionary.data.website}>
                        {formatUrlDisplay(dictionary.data.website)}
                    </Link>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.summaryText}>{dictionary.profile.description}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{dictionary.experience.title}</Text>
                {dictionary.experience.experiences.map((exp, index: number) => (
                    <View key={index} style={styles.experienceItem} wrap={false}>
                        <View style={styles.expHeader}>
                            <Text style={styles.expTitle}>{exp.title}</Text>
                            <Text style={styles.expDate}>{exp.date}</Text>
                        </View>
                        {renderCompany(exp.company, exp.location)}
                        <View>
                            {exp.description
                                ? parseHtmlDescription(exp.description).map((para, i) => renderParagraph(para, i))
                                : null}
                        </View>
                    </View>
                ))}
            </View>

            <View style={styles.section} break>
                <Text style={styles.sectionTitle}>{dictionary.skills.title}</Text>

                {dictionary.skills.categories.map((category: { name: string, items: string[] }, catIndex: number) => (
                    <View key={catIndex} style={styles.skillRow} wrap={false}>
                        <Text style={styles.skillItemsText}>
                            <Text style={styles.skillCategoryName}>{category.name}: </Text>
                            {category.items.join(', ')}
                        </Text>
                    </View>
                ))}
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{dictionary.education.academicTitle}</Text>
                {dictionary.education.academic.map((edu, index: number) => (
                    <View key={index} style={styles.eduItem} wrap={false}>
                        <View style={styles.eduHeader}>
                            <Text style={styles.eduDegree}>{edu.degree}</Text>
                            <Text style={styles.eduDate}>{edu.date}</Text>
                        </View>
                        <Text style={styles.eduSchool}>
                            {edu.almaMater}{edu.location ? ` | ${edu.location}` : ''}
                        </Text>
                    </View>
                ))}
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{dictionary.education.certificationsTitle}</Text>
                {dictionary.education.certifications.map((cert, index: number) => (
                    <View key={index} style={styles.eduItem} wrap={false}>
                        <View style={styles.eduHeader}>
                            <Text style={styles.eduDegree}>{cert.degree}</Text>
                            <Text style={styles.eduDate}>{cert.date}</Text>
                        </View>
                        <Text style={styles.eduSchool}>{cert.almaMater}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>{dictionary.profile.languagesLabel.replace(':', '')}</Text>
                <Text style={styles.summaryText}>{dictionary.profile.languages}</Text>
            </View>

            <Text fixed style={styles.footer}>{dictionary.profile.name} | {new Date().getFullYear()}</Text>
        </Page>
    </Document>
);
