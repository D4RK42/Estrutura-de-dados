import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch
} from 'react-native';
import colors from '../../constants/colors';

const proximasEntregas = [
  { id: 1, pedido: '#12346', farmacia: 'Farmácia Sagrada', distancia: '2,4 km', valor: 'AOA 600' },
];

export default function EntregadorHomeScreen({ navigation }) {
  const [disponivel, setDisponivel] = useState(true);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Olá, Carlos 👋</Text>
            <Text style={styles.greetingSub}>Pronto para entregar?</Text>
          </View>
          <View style={styles.avatarBox}>
            <Text style={styles.avatarText}>CF</Text>
          </View>
        </View>

        {/* Toggle disponibilidade */}
        <View style={[styles.statusCard, disponivel ? styles.statusOn : styles.statusOff]}>
          <View>
            <Text style={styles.statusTitulo}>
              {disponivel ? '🟢 Você está disponível' : '🔴 Você está offline'}
            </Text>
            <Text style={styles.statusSub}>
              {disponivel ? 'Pronto para receber entregas' : 'Ative para receber entregas'}
            </Text>
          </View>
          <Switch
            value={disponivel}
            onValueChange={setDisponivel}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={disponivel ? colors.primary : colors.textGray}
          />
        </View>

        {/* Stats do dia */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValor}>12</Text>
            <Text style={styles.statLabel}>Entregas hoje</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValor}>⭐ 4.9</Text>
            <Text style={styles.statLabel}>Avaliação</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValor}>AOA 8.500</Text>
            <Text style={styles.statLabel}>Ganhos hoje</Text>
          </View>
        </View>

        {/* Ganhos extras */}
        <View style={styles.ganhosRow}>
          <View style={[styles.ganhoCard, { backgroundColor: '#E8F5E9' }]}>
            <Text style={styles.ganhoLabel}>Ganhos hoje</Text>
            <Text style={styles.ganhoValor}>AOA 8.500</Text>
          </View>
          <View style={[styles.ganhoCard, { backgroundColor: '#FFF3E0' }]}>
            <Text style={styles.ganhoLabel}>Incentivos</Text>
            <Text style={[styles.ganhoValor, { color: '#E65100' }]}>AOA 1.500</Text>
          </View>
        </View>

        {/* Próximas entregas */}
        <Text style={styles.sectionTitle}>Próximas entregas</Text>
        {disponivel ? (
          proximasEntregas.map(e => (
            <TouchableOpacity
              key={e.id}
              style={styles.entregaCard}
              onPress={() => navigation.navigate('NovaEntrega', { entrega: e })}
            >
              <View style={styles.entregaInfo}>
                <Text style={styles.entregaPedido}>Pedido {e.pedido}</Text>
                <Text style={styles.entregaFarmacia}>🏥 {e.farmacia}</Text>
                <View style={styles.entregaDetalhes}>
                  <Text style={styles.entregaDetalhe}>📍 {e.distancia}</Text>
                  <Text style={styles.entregaDetalhe}>💰 {e.valor}</Text>
                </View>
              </View>
              <TouchableOpacity
                style={styles.verBtn}
                onPress={() => navigation.navigate('NovaEntrega', { entrega: e })}
              >
                <Text style={styles.verBtnText}>Ver detalhes</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.offlineBox}>
            <Text style={styles.offlineText}>Aguardando novas solicitações...</Text>
          </View>
        )}

      </ScrollView>

      {/* Tab bar */}
      <View style={styles.tabBar}>
        {[
          { icon: '🏠', label: 'Início', tela: 'EntregadorHome', ativo: true },
          { icon: '🛵', label: 'Entregas', tela: 'NovaEntrega' },
          { icon: '💰', label: 'Ganhos', tela: 'Ganhos' },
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
  content: { padding: 20, paddingTop: 56, paddingBottom: 100 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: { fontSize: 22, fontWeight: 'bold', color: colors.text },
  greetingSub: { fontSize: 14, color: colors.textGray, marginTop: 2 },
  avatarBox: {
    width: 48, height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 16, fontWeight: 'bold', color: colors.white },
  statusCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  statusOn: { backgroundColor: '#E8F5E9' },
  statusOff: { backgroundColor: '#FFEBEE' },
  statusTitulo: { fontSize: 15, fontWeight: 'bold', color: colors.text },
  statusSub: { fontSize: 13, color: colors.textGray, marginTop: 4 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  statCard: {
    flex: 1,
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  statValor: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  statLabel: { fontSize: 11, color: colors.textGray, marginTop: 4, textAlign: 'center' },
  ganhosRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  ganhoCard: { flex: 1, borderRadius: 12, padding: 16 },
  ganhoLabel: { fontSize: 12, color: colors.textGray, marginBottom: 4 },
  ganhoValor: { fontSize: 18, fontWeight: 'bold', color: colors.primary },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  entregaCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
  },
  entregaInfo: { marginBottom: 12 },
  entregaPedido: { fontSize: 15, fontWeight: 'bold', color: colors.text },
  entregaFarmacia: { fontSize: 13, color: colors.textGray, marginTop: 4 },
  entregaDetalhes: { flexDirection: 'row', gap: 16, marginTop: 8 },
  entregaDetalhe: { fontSize: 13, color: colors.textGray },
  verBtn: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 10,
    alignItems: 'center',
  },
  verBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 13 },
  offlineBox: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
  },
  offlineText: { fontSize: 14, color: colors.textGray },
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