import type { ReactNode } from "react";
import {
  Document,
  Image,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import type { GithubUser } from "../types";
import type { CvData, CvProject } from "../types/cv";

const SIDEBAR = 190;

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    paddingVertical: 28,
    fontFamily: "Helvetica",
    fontSize: 10,
    color: "#1e293b",
  },
  sidebarBg: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: SIDEBAR,
    backgroundColor: "#0f172a",
  },
  sidebar: { width: SIDEBAR, paddingHorizontal: 18 },
  main: { width: 595 - SIDEBAR, paddingHorizontal: 26 },

  photo: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 14,
    alignSelf: "center",
  },
  sideSection: { marginBottom: 16 },
  sideTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: "#38bdf8",
    letterSpacing: 1,
    marginBottom: 6,
  },
  sideText: { fontSize: 9, color: "#e2e8f0", marginBottom: 4, lineHeight: 1.3 },

  name: { fontSize: 22, fontFamily: "Helvetica-Bold", color: "#0f172a" },
  headline: { fontSize: 11, color: "#475569", marginTop: 3, marginBottom: 14 },
  section: { marginBottom: 14 },
  sectionTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#0f172a",
    letterSpacing: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    paddingBottom: 3,
    marginBottom: 8,
  },
  item: { marginBottom: 9 },
  itemTitle: { fontSize: 10.5, fontFamily: "Helvetica-Bold" },
  itemMeta: { fontSize: 9, color: "#64748b", marginBottom: 2 },
  body: { fontSize: 9.5, lineHeight: 1.4, color: "#334155" },
  link: { fontSize: 10.5, fontFamily: "Helvetica-Bold", color: "#0369a1" },
});

function SideSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.sideSection}>
      <Text style={styles.sideTitle}>{title}</Text>
      {children}
    </View>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const splitList = (text: string) =>
  text.split(",").map((s) => s.trim()).filter(Boolean);

interface Props {
  cv: CvData;
  user: GithubUser;
  skills: string[];
  projects: CvProject[];
}

export function CvDocument({ cv, user, skills, projects }: Props) {
  const allSkills = [...new Set([...splitList(cv.extraSkills), ...skills])];
  const languages = splitList(cv.languages);
  const contact = [
    cv.email,
    cv.phone,
    cv.location,
    cv.linkedin,
    `github.com/${user.login}`,
  ].filter(Boolean);

  return (
    <Document title={`Hoja de vida - ${cv.fullName}`} author={cv.fullName}>
      <Page size="A4" style={styles.page}>
        <View fixed style={styles.sidebarBg} />

        <View style={styles.sidebar}>
          {cv.showPhoto && <Image src={user.avatar_url} style={styles.photo} />}

          <SideSection title="CONTACTO">
            {contact.map((item) => (
              <Text key={item} style={styles.sideText}>{item}</Text>
            ))}
          </SideSection>

          {allSkills.length > 0 && (
            <SideSection title="HABILIDADES">
              {allSkills.map((s) => (
                <Text key={s} style={styles.sideText}>• {s}</Text>
              ))}
            </SideSection>
          )}

          {languages.length > 0 && (
            <SideSection title="IDIOMAS">
              {languages.map((l) => (
                <Text key={l} style={styles.sideText}>• {l}</Text>
              ))}
            </SideSection>
          )}
        </View>

        <View style={styles.main}>
          <Text style={styles.name}>{cv.fullName}</Text>
          {cv.headline ? <Text style={styles.headline}>{cv.headline}</Text> : null}

          {cv.profile ? (
            <Section title="PERFIL PROFESIONAL">
              <Text style={styles.body}>{cv.profile}</Text>
            </Section>
          ) : null}

          {cv.experience.length > 0 && (
            <Section title="EXPERIENCIA LABORAL">
              {cv.experience.map((exp) => (
                <View key={exp.id} style={styles.item} wrap={false}>
                  <Text style={styles.itemTitle}>{exp.role}</Text>
                  <Text style={styles.itemMeta}>
                    {[exp.company, exp.period].filter(Boolean).join("  |  ")}
                  </Text>
                  {exp.description
                    .split("\n")
                    .filter((line) => line.trim())
                    .map((line, i) => (
                      <Text key={i} style={styles.body}>• {line.trim()}</Text>
                    ))}
                </View>
              ))}
            </Section>
          )}

          {cv.education.length > 0 && (
            <Section title="EDUCACIÓN">
              {cv.education.map((edu) => (
                <View key={edu.id} style={styles.item} wrap={false}>
                  <Text style={styles.itemTitle}>{edu.title}</Text>
                  <Text style={styles.itemMeta}>
                    {[edu.institution, edu.period].filter(Boolean).join("  |  ")}
                  </Text>
                </View>
              ))}
            </Section>
          )}

          {projects.length > 0 && (
            <Section title="PROYECTOS DESTACADOS">
              {projects.map((p) => (
                <View key={p.name} style={styles.item} wrap={false}>
                  <Link src={p.url} style={styles.link}>{p.name}</Link>
                  {p.language ? <Text style={styles.itemMeta}>{p.language}</Text> : null}
                  <Text style={styles.body}>{p.summary}</Text>
                </View>
              ))}
            </Section>
          )}
        </View>
      </Page>
    </Document>
  );
}