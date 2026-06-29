// screens/HomeScreen.js
// Halaman utama aplikasi — menampilkan info deployment

import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { useOTAUpdate } from '../hooks/useOTAUpdate';
import { logEvent, addBreadcrumb } from '../utils/errorTracking';

export default function HomeScreen() {
  const { colors, isDark } = useTheme();
  const { isChecking, isUpdateAvailable, checkForUpdates } = useOTAUpdate();

  function handleCekUpdate() {
    addBreadcrumb('ui', 'Tombol cek update ditekan');
    logEvent('User menekan cek update manual');
    checkForUpdates();
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
    >
      {/* ── HEADER ── */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.appTitle, { color: colors.primary }]}>🚀 MyApp Deployment</Text>
        <Text style={[styles.appSubtitle, { color: colors.subtext }]}>
          Pertemuan 15 — P-Mobile UIR
        </Text>
        <Text style={[styles.badge, { backgroundColor: isDark ? '#333' : '#e8f5e9', color: colors.primary }]}>
          {isDark ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </Text>
      </View>

      {/* ── OTA UPDATE ── */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>📡 OTA Update</Text>
        <Text style={[styles.desc, { color: colors.subtext }]}>
          Over-The-Air update memungkinkan perbaikan JS langsung ke pengguna tanpa upload ulang ke Play Store.
        </Text>

        {isChecking ? (
          <View style={styles.row}>
            <ActivityIndicator color={colors.primary} size="small" />
            <Text style={[styles.statusText, { color: colors.subtext }]}> Memeriksa update...</Text>
          </View>
        ) : (
          <Text style={[styles.statusText, {
            color: isUpdateAvailable ? colors.warning : colors.success
          }]}>
            {isUpdateAvailable ? '⚠️ Ada update baru!' : '✅ Sudah versi terbaru'}
          </Text>
        )}

        <TouchableOpacity
          style={[styles.button, { backgroundColor: colors.primary }]}
          onPress={handleCekUpdate}
          disabled={isChecking}
        >
          <Text style={styles.buttonText}>Cek Update Manual</Text>
        </TouchableOpacity>
      </View>

      {/* ── INFO DEPLOYMENT ── */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>📋 Info Deployment</Text>
        <InfoRow label="Versi App" value="1.0.0" colors={colors} />
        <InfoRow label="Expo SDK" value="56" colors={colors} />
        <InfoRow label="Build Type" value="EAS Build" colors={colors} />
        <InfoRow label="OTA Channel" value="production" colors={colors} />
        <InfoRow label="Platform" value="Android / iOS" colors={colors} />
      </View>

      {/* ── SIKLUS DEPLOYMENT ── */}
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>🔄 Siklus Modern</Text>
        {['Code 💻', 'Build 🏗️', 'Ship 🚀', 'Monitor 📊', 'Fix 🔧', 'Repeat 🔁'].map((step, i) => (
          <View key={i} style={styles.stepRow}>
            <View style={[styles.stepDot, { backgroundColor: colors.primary }]} />
            <Text style={[styles.stepText, { color: colors.text }]}>{step}</Text>
          </View>
        ))}
      </View>

    </ScrollView>
  );
}

// Komponen baris info
function InfoRow({ label, value, colors }) {
  return (
    <View style={[styles.infoRow, { borderBottomColor: colors.border }]}>
      <Text style={[styles.infoLabel, { color: colors.subtext }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: colors.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
    paddingBottom: 40,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    gap: 10,
  },
  appTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  appSubtitle: {
    fontSize: 13,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  desc: {
    fontSize: 13,
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  infoLabel: {
    fontSize: 13,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 4,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  stepText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
