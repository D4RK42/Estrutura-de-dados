import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList
} from 'react-native';
import colors from '../../constants/colors';

const historico = [
  { id: 1, pedido: '#12346', valor: 'AOA 600', hora: '10:45' },
  { id: 2, pedido: '#12345', valor: 'AOA 500', hora: '09:20' },
  { id: 3, pedido: '#12344', valor: 'AOA 500', hora: '09:15' },
  { id: 4, pedido: '#12343', valor: 'AOA 600', hora: '07:30' },
];

const periodos = ['Hoje', 'Semana', 'Mês'];

export default function GanhosScreen({ navigation }) {
  const [periodo, setPeriodo] = useState('Hoje');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meus Ganhos</Text>
        {/* Seletor de período */}
        <View style={styles.periodoRow}>
          {periodos.map(p => (
            <TouchableOpacity
              key={p}
              style={[styles.periodoBtn, periodo === p && styles.periodoBtnAtivo]}
              onPress={() => setPeriodo(p)}
            >
              <Text style={[styles.periodoBtnText, periodo === p && styles.periodoBtnTextAtivo]}>
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Total ganho */}
      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>Total ganho</Text>
        <Text style={styles.totalValor}>AOA 8.500</Text>
        <View style={styles.totalRow}>
          <View style={styles.totalItem}>
            <Text style={styles.totalItemValor}>12</Text>
            <Text style={styles.totalItemLabel}>Entregas</Text>
          </View>
          <View style={styles.totalSeparador} />
          <View style={styles.totalItem}>
            <Text style={styles.totalItemValor}>AOA 708</Text>
            <Text style={styles.totalItemLabel}>Valor médio</Text>
          </View>
        </View>
      </View>

      {/* Histórico */}
      <Text style={styles.sectionTitle}>Detalhes</Text>
      <FlatList
        data={historico}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardEmojiBg}>
              <Text style={styles.cardEmoji}>🛵</Text>
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardPedido}>Entrega {item.pedido}</Text>
              <Text style={styles.cardHora}>{item.hora}</Text>
            </View>
            <Text style={styles.cardValor}>{item.valor}</Text>
          </View>
        )}
      />

      {/* Tab bar */}
      <View style={styles.tabBar}>
        {[
          { icon: '🏠', label: 'Início', tela: 'EntregadorHome' },
          { icon: '🛵', label: 'Entregas', tela: 'NovaEntrega' },
          { icon: '💰', label: 'Ganhos', tela: 'Ganhos', ativo: true },
          { icon: '👤', label: 'Perfil', tela: 'EntregadorHome' },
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
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  periodoRow: { flexDirection: 'row', gap: 8 },
  periodoBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.inputBg,
  },
  periodoBtnAtivo: { backgroundColor: colors.primary },
  periodoBtnText: { fontSize: 13, color: colors.textGray },
  periodoBtnTextAtivo: { color: colors.white, fontWeight: 'bold' },
  totalBox: {
    backgroundColor: colors.primary,
    margin: 20,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
  },
  totalLabel: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 4 },
  totalValor: { fontSize: 36, fontWeight: 'bold', color: colors.white, marginBottom: 20 },
  totalRow: { flexDirection: 'row', width: '100%' },
  totalItem: { flex: 1, alignItems: 'center' },
  totalSeparador: { width: 1, backgroundColor: 'rgba(255,255,255,0.3)' },
  totalItemValor: { fontSize: 18, fontWeight: 'bold', color: colors.white },
  totalItemLabel: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  sectionTitle: {
    fontSize: 16, fontWeight: 'bold',
    color: colors.text,
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  lista: { paddingHorizontal: 20, paddingBottom: 100 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
    gap: 12,
  },
  cardEmojiBg: {
    width: 44, height: 44,
    borderRadius: 22,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardEmoji: { fontSize: 22 },
  cardInfo: { flex: 1 },
  cardPedido: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  cardHora: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  cardValor: { fontSize: 15, fontWeight: 'bold', color: colors.primary },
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