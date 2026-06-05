import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

const opcoesPerfil = [
  { id: 1, emoji: '📍', label: 'Meus Endereços', tela: 'Endereco' },
  { id: 2, emoji: '💳', label: 'Formas de Pagamento', tela: 'Pagamento' },
  { id: 3, emoji: '📋', label: 'Meus Pedidos', tela: 'AcompanharPedido' },
  { id: 4, emoji: '⭐', label: 'Avaliações', tela: null },
  { id: 5, emoji: '🔔', label: 'Notificações', tela: 'Notificacoes' },
  { id: 6, emoji: '⚙️', label: 'Configurações', tela: null },
  { id: 7, emoji: '🎧', label: 'Suporte', tela: 'Suporte' },
];

export default function PerfilScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Perfil</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Avatar e nome */}
        <View style={styles.avatarBox}>
          <View style={styles.avatar}>
            <Text style={styles.avatarLetras}>JS</Text>
          </View>
          <Text style={styles.nome}>João Silva</Text>
          <Text style={styles.email}>joao@email.com</Text>
          <Text style={styles.telefone}>+244 9XX XXX XXX</Text>
          <TouchableOpacity style={styles.editarBtn}>
            <Text style={styles.editarBtnText}>Editar perfil</Text>
          </TouchableOpacity>
        </View>

        {/* Opções */}
        {opcoesPerfil.map(op => (
          <TouchableOpacity
            key={op.id}
            style={styles.card}
            onPress={() => op.tela && navigation.navigate(op.tela)}
          >
            <Text style={styles.cardEmoji}>{op.emoji}</Text>
            <Text style={styles.cardLabel}>{op.label}</Text>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}

        {/* Toggle entrega rápida */}
        <View style={styles.toggleCard}>
          <Text style={styles.cardEmoji}>⚡</Text>
          <Text style={styles.cardLabel}>Entrega rápida</Text>
          <View style={styles.toggleOn}>
            <Text style={styles.toggleText}>ON</Text>
          </View>
        </View>

        {/* Toggle promoções */}
        <View style={styles.toggleCard}>
          <Text style={styles.cardEmoji}>🏷️</Text>
          <Text style={styles.cardLabel}>Promoção</Text>
          <View style={styles.toggleOff}>
            <Text style={styles.toggleTextOff}>OFF</Text>
          </View>
        </View>
      </ScrollView>

      {/* Tab bar */}
      <View style={styles.tabBar}>
        {[
          { icon: '🏠', label: 'Início', tela: 'Home' },
          { icon: '📋', label: 'Pedidos', tela: 'AcompanharPedido' },
          { icon: '❤️', label: 'Favoritos', tela: 'Favoritos' },
          { icon: '👤', label: 'Perfil', tela: 'Perfil', ativo: true },
        ].map(tab => (
          <TouchableOpacity
            key={tab.label}
            style={styles.tabItem}
            onPress={() => navigation.navigate(tab.tela)}
          >
            <Text style={styles.tabIcon}>{tab.icon}</Text>
            <Text style={[styles.tabLabel, tab.ativo && { color: colors.primary }]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
  },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: colors.text },
  content: { padding: 20, paddingBottom: 100 },
  avatarBox: { alignItems: 'center', marginBottom: 32 },
  avatar: {
    width: 80, height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarLetras: { fontSize: 28, fontWeight: 'bold', color: colors.white },
  nome: { fontSize: 20, fontWeight: 'bold', color: colors.text },
  email: { fontSize: 13, color: colors.textGray, marginTop: 4 },
  telefone: { fontSize: 13, color: colors.textGray, marginTop: 2 },
  editarBtn: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  editarBtnText: { color: colors.primary, fontSize: 13, fontWeight: 'bold' },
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
  cardEmoji: { fontSize: 20 },
  cardLabel: { flex: 1, fontSize: 14, color: colors.text },
  arrow: { fontSize: 22, color: colors.textGray },
  toggleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
    gap: 12,
  },
  toggleOn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  toggleOff: {
    backgroundColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  toggleText: { color: colors.white, fontSize: 12, fontWeight: 'bold' },
  toggleTextOff: { color: colors.textGray, fontSize: 12, fontWeight: 'bold' },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    paddingVertical: 10,
    paddingBottom: 24,
  },
  tabItem: { flex: 1, alignItems: 'center' },
  tabIcon: { fontSize: 20, marginBottom: 2 },
  tabLabel: { fontSize: 11, color: colors.textGray },
});