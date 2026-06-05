import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

const opcoes = [
  { id: 1, emoji: '💬', label: 'Falar no WhatsApp', sub: 'Atendimento rápido' },
  { id: 2, emoji: '📞', label: 'Ligação telefônica', sub: '+244 938 123 456' },
  { id: 3, emoji: '📧', label: 'Email', sub: 'suporte@farmaentregas.ao' },
  { id: 4, emoji: '❓', label: 'Perguntas frequentes', sub: 'Tire suas dúvidas' },
];

export default function SuporteScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Suporte</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Banner */}
        <View style={styles.banner}>
          <Text style={styles.bannerEmoji}>🎧</Text>
          <Text style={styles.bannerTitulo}>Central de Suporte</Text>
          <Text style={styles.bannerSub}>Como podemos ajudar?</Text>
        </View>

        {/* Opções */}
        {opcoes.map(op => (
          <TouchableOpacity key={op.id} style={styles.card}>
            <View style={styles.emojiBox}>
              <Text style={styles.emoji}>{op.emoji}</Text>
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardLabel}>{op.label}</Text>
              <Text style={styles.cardSub}>{op.sub}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        {/* Sair da conta */}
        <TouchableOpacity style={styles.sairBtn}>
          <Text style={styles.sairBtnText}>🚪 Sair da conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
  },
  backBtn: { fontSize: 24, color: colors.text },
  headerTitle: { fontSize: 17, fontWeight: 'bold', color: colors.text },
  content: { padding: 20, paddingBottom: 40 },
  banner: {
    backgroundColor: '#E8F5E9',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  bannerEmoji: { fontSize: 48, marginBottom: 8 },
  bannerTitulo: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  bannerSub: { fontSize: 13, color: colors.textGray, marginTop: 4 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
    gap: 12,
  },
  emojiBox: {
    width: 44, height: 44,
    borderRadius: 22,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 22 },
  cardInfo: { flex: 1 },
  cardLabel: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  cardSub: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  arrow: { fontSize: 22, color: colors.textGray },
  sairBtn: {
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  sairBtnText: { color: colors.danger, fontWeight: 'bold', fontSize: 14 },
});