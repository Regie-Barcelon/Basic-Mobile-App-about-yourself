import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";

interface Skill {
  id: string;
  name: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
}

const skills: Skill[] = [
  { id: "1", name: "React Native" },
  { id: "2", name: "TypeScript" },
  { id: "3", name: "JavaScript" },
  { id: "4", name: "HTML" },
  { id: "5", name: "CSS" },
  { id: "6", name: "Node.js" },
  { id: "7", name: "MySQL" },
  { id: "8", name: "Git" },
];

const projects: Project[] = [
  {
    id: "0",
    title: "AutiVity: AI-Assisted Adaptive Developmental Learning System for Learners with Autism Spectrum Disorder (ASD)",
    description:
      "Developed an AI-powered adaptive learning platform designed for learners with Autism Spectrum Disorder (ASD). The system provides personalized learning activities, real-time progress monitoring, performance analytics, and communication tools for SPED teachers and parents, creating an integrated environment that supports individualized learning and developmental growth.",
  },
  {
    id: "1",
    title: "Gatherly: Event Management System (GEMS)",
    description:
      "Developed a secure event management platform with End-to-End Encrypted (E2EE) messaging, event scheduling, participant management, and privacy-focused communication features.",
  },
  {
    id: "2",
    title: "FEED: Feeding Encoding, Evaluation, and Data Management System",
    description:
      "Created a digital system for managing feeding program records, participant evaluation, progress monitoring, and report generation to improve operational efficiency.",
  },
  {
    id: "3",
    title: "Data Cleaning and Profiling System",
    description:
      "Built a data quality management tool capable of profiling datasets, identifying inconsistencies, handling missing values, detecting duplicates, and supporting automated data cleaning processes.",
  },
];

export default function App(): React.JSX.Element {
  const handleContact = (): void => {
  Alert.alert(
    "📬 Contact Information",
    "👤 Regie D. Barcelon\n\n📧 Email:\nregiebarcelon@gmail.com\n\n📱 Mobile Number:\n09519059947\n\n🌐 Facebook:\nRegie D. Barcelon"
  );
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <Image
            source={require("./assets/profile.jpg")}
            style={styles.avatar}
          />

          <Text style={styles.name}>Regie Barcelon</Text>

          <Text style={styles.tagline}>
            BIST Student | Mobile & Web Developer
          </Text>
        </View>

        {/* About Me Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>

          <View style={styles.card}>
            <Text style={styles.aboutText}>
              I am Regie Barcelon, a 20-year-old Bachelor of Information Systems
              and Technology (BIST) student from Section 3202. I have a strong
              interest in mobile and web development and enjoy creating
              user-friendly applications. I am passionate about learning new
              technologies, improving my programming skills, and building
              innovative digital solutions.
            </Text>
          </View>
        </View>

        {/* Skills Matrix */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Skills Matrix</Text>

          <View style={styles.card}>
            <View style={styles.skillsContainer}>
              {skills.map((skill) => (
                <View key={skill.id} style={styles.skillChip}>
                  <Text style={styles.skillText}>{skill.name}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Featured Projects */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured Projects</Text>

          <FlatList
            data={projects}
            scrollEnabled={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.projectCard}>
                <Text style={styles.projectTitle}>{item.title}</Text>

                <Text style={styles.projectDescription}>
                  {item.description}
                </Text>
              </View>
            )}
          />
        </View>

        {/* Contact Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}></Text>

          <TouchableOpacity
            style={styles.contactButton}
            onPress={handleContact}
          >
            <Text style={styles.buttonText}>Contact Me</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F8",
  },

  header: {
    backgroundColor: "#2563EB",
    alignItems: "center",
    paddingVertical: 35,
    paddingHorizontal: 20,
  },

  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: "#FFFFFF",
    marginBottom: 15,
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  tagline: {
    fontSize: 16,
    color: "#E5E7EB",
    marginTop: 5,
    textAlign: "center",
  },

  section: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#1F2937",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    elevation: 3,
  },

  aboutText: {
    fontSize: 16,
    color: "#4B5563",
    lineHeight: 24,
  },

  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  skillChip: {
    backgroundColor: "#DBEAFE",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },

  skillText: {
    color: "#1E40AF",
    fontWeight: "600",
  },

  projectCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
  },

  projectTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 8,
  },

  projectDescription: {
    fontSize: 15,
    color: "#6B7280",
    lineHeight: 22,
  },

  contactButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",

    
  },
});