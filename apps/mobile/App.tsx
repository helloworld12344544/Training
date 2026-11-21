import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const colors = {
  background: "#0B0D12",
  surface: "#141821",
  surfaceRaised: "#1B202B",
  border: "#272E3A",
  text: "#F4F6FA",
  muted: "#929BAA",
  accent: "#C7F36B",
  accentDark: "#25351A",
};

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.tag}>
      <View style={styles.tagDot} />
      <Text style={styles.tagText}>{children}</Text>
    </View>
  );
}

function SectionHeading({
  title,
  action,
}: {
  title: string;
  action?: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? <Text style={styles.sectionAction}>{action}</Text> : null}
    </View>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.82}
      onPress={onPress}
      style={styles.featureCard}
    >
      <View style={styles.featureTop}>
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={21} color={colors.accent} />
        </View>
        <Ionicons name="arrow-up-right" size={19} color={colors.muted} />
      </View>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
      <Text style={styles.featureLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  const showComingSoon = (feature: string) => {
    // Temporary interaction until the Builder flow is implemented.
    console.log(`${feature} is coming next`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Ionicons name="body" size={21} color={colors.background} />
            </View>
            <View>
              <Text style={styles.brandName}>MUSCLE MAP</Text>
              <Text style={styles.brandCaption}>COACHING INTELLIGENCE</Text>
            </View>
          </View>
          <TouchableOpacity
            accessibilityLabel="Notifications"
            style={styles.headerButton}
            onPress={() => showComingSoon("Notifications")}
          >
            <Ionicons name="notifications-outline" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.hero}>
          <Tag>YOUR COACHING WORKSPACE</Tag>
          <Text style={styles.heroTitle}>
            Train with{"\n"}
            <Text style={styles.heroAccent}>understanding.</Text>
          </Text>
          <Text style={styles.heroDescription}>
            Anatomy, movement and smart programming — connected in one place.
          </Text>
          <View style={styles.heroFooter}>
            <View style={styles.heroLine} />
            <Text style={styles.heroFootnote}>BUILT FOR COACHES</Text>
          </View>
          <View pointerEvents="none" style={styles.heroOrb}>
            <View style={styles.orbInner} />
          </View>
        </View>

        <SectionHeading title="Your workspace" />
        <View style={styles.featureGrid}>
          <FeatureCard
            icon="barbell-outline"
            title="Program Builder"
            description="Build structured training plans around real goals."
            label="START BUILDING"
            onPress={() => showComingSoon("Program Builder")}
          />
          <FeatureCard
            icon="body-outline"
            title="3D Anatomy"
            description="Explore muscles and understand how the body moves."
            label="EXPLORE ANATOMY"
            onPress={() => showComingSoon("3D Anatomy")}
          />
        </View>

        <SectionHeading title="The method" />
        <View style={styles.methodCard}>
          <View style={styles.methodItem}>
            <View style={styles.methodNumber}><Text style={styles.numberText}>01</Text></View>
            <View style={styles.methodCopy}>
              <Text style={styles.methodTitle}>Understand the body</Text>
              <Text style={styles.methodDescription}>Learn the muscles behind every movement.</Text>
            </View>
          </View>
          <View style={styles.methodDivider} />
          <View style={styles.methodItem}>
            <View style={styles.methodNumber}><Text style={styles.numberText}>02</Text></View>
            <View style={styles.methodCopy}>
              <Text style={styles.methodTitle}>Choose the movement</Text>
              <Text style={styles.methodDescription}>Connect exercises with biomechanics.</Text>
            </View>
          </View>
          <View style={styles.methodDivider} />
          <View style={styles.methodItem}>
            <View style={styles.methodNumber}><Text style={styles.numberText}>03</Text></View>
            <View style={styles.methodCopy}>
              <Text style={styles.methodTitle}>Build the program</Text>
              <Text style={styles.methodDescription}>Turn coaching intent into a clear plan.</Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>MUSCLE MAP</Text>
          <Text style={styles.footerVersion}>EARLY ACCESS · v0.1.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 22, paddingTop: 10, paddingBottom: 34 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 34 },
  brand: { flexDirection: "row", alignItems: "center", gap: 11 },
  brandMark: { width: 40, height: 40, borderRadius: 13, backgroundColor: colors.accent, alignItems: "center", justifyContent: "center" },
  brandName: { color: colors.text, fontSize: 14, fontWeight: "900", letterSpacing: 2.1 },
  brandCaption: { color: colors.muted, fontSize: 8, fontWeight: "700", letterSpacing: 1.65, marginTop: 4 },
  headerButton: { width: 40, height: 40, borderRadius: 13, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, alignItems: "center", justifyContent: "center" },
  hero: { minHeight: 260, backgroundColor: colors.surface, borderRadius: 25, borderWidth: 1, borderColor: colors.border, padding: 22, marginBottom: 32, overflow: "hidden", justifyContent: "space-between" },
  tag: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start", backgroundColor: colors.accentDark, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 30, gap: 7 },
  tagDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.accent },
  tagText: { color: colors.accent, fontSize: 9, fontWeight: "800", letterSpacing: 1.15 },
  heroTitle: { color: colors.text, fontSize: 38, lineHeight: 43, fontWeight: "800", letterSpacing: -1.5, marginTop: 23 },
  heroAccent: { color: colors.accent },
  heroDescription: { color: colors.muted, fontSize: 13, lineHeight: 20, maxWidth: 245, marginTop: 12 },
  heroFooter: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 24 },
  heroLine: { width: 27, height: 2, backgroundColor: colors.accent },
  heroFootnote: { color: "#6F7887", fontSize: 9, fontWeight: "800", letterSpacing: 1.6 },
  heroOrb: { position: "absolute", width: 190, height: 190, borderRadius: 95, borderWidth: 1, borderColor: "#303A2C", right: -76, top: 40, alignItems: "center", justifyContent: "center" },
  orbInner: { width: 132, height: 132, borderRadius: 66, borderWidth: 1, borderColor: "#3C4C31" },
  sectionHeading: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: "800", letterSpacing: -0.35 },
  sectionAction: { color: colors.accent, fontSize: 11, fontWeight: "700" },
  featureGrid: { flexDirection: "row", gap: 12, marginBottom: 31 },
  featureCard: { flex: 1, minHeight: 194, backgroundColor: colors.surface, borderRadius: 20, borderWidth: 1, borderColor: colors.border, padding: 15 },
  featureTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 18 },
  iconWrap: { width: 39, height: 39, borderRadius: 13, backgroundColor: colors.accentDark, alignItems: "center", justifyContent: "center" },
  featureTitle: { color: colors.text, fontSize: 15, fontWeight: "800", marginBottom: 7 },
  featureDescription: { color: colors.muted, fontSize: 11, lineHeight: 16, minHeight: 48 },
  featureLabel: { color: colors.accent, fontSize: 8, fontWeight: "900", letterSpacing: 1.1, marginTop: 13 },
  methodCard: { backgroundColor: colors.surface, borderRadius: 20, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 16, paddingVertical: 5 },
  methodItem: { flexDirection: "row", alignItems: "center", paddingVertical: 15, gap: 13 },
  methodNumber: { width: 34, height: 34, borderRadius: 11, backgroundColor: colors.surfaceRaised, alignItems: "center", justifyContent: "center" },
  numberText: { color: colors.accent, fontSize: 10, fontWeight: "900" },
  methodCopy: { flex: 1 },
  methodTitle: { color: colors.text, fontSize: 13, fontWeight: "700", marginBottom: 4 },
  methodDescription: { color: colors.muted, fontSize: 11, lineHeight: 16 },
  methodDivider: { height: 1, backgroundColor: colors.border, marginLeft: 47 },
  footer: { flexDirection: "row", justifyContent: "space-between", marginTop: 29, paddingHorizontal: 2 },
  footerBrand: { color: "#697282", fontSize: 9, fontWeight: "900", letterSpacing: 1.6 },
  footerVersion: { color: "#596170", fontSize: 9, fontWeight: "700", letterSpacing: 1 },
});
