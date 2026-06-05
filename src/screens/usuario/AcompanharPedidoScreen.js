import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

const etapas = [
  { id: 1, label: 'Pedido confirmado', sub: 'Estamos preparando seu pedido', feito: true },
  { id: 2, label: 'Em separação', sub: 'Farmácia está separando os itens', feito: true },
  { id: 3, label: 'Saiu para entrega', sub: 'Pedido está a caminho', feito: false },
  { id: 4, label: 'Entregue', sub: 'Recebido com sucesso', feito: false },
];

export default function AcompanharPedidoScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Acompanhar Pedido</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Número do pedido */}
        <View style={styles.pedidoBox}>
          <Text style={styles.pedidoNum}>Pedido #12345</Text>
          <Text style={styles.pedidoData}>12 Mai, 10:30</Text>
        </View>

        {/* Linha do tempo */}
        {etapas.map((etapa, index) => (
          <View key={etapa.id} style={styles.etapaRow}>
            {/* Linha vertical */}
            <View style={styles.etapaEsquerda}>
              <View style={[styles.etapaCirculo, etapa.feito && styles.etapaCirculoFeito]}>
                {etapa.feito && <Text style={styles.etapaCheck}>✓</Text>}
              </View>
              {index < etapas.length - 1 && (
                <View style={[styles.etapaLinha, etapa.feito && styles.etapaLinhaFeita]} />
              )}
            </View>

            <View style={styles.etapaConteudo}>
              <Text style={[styles.etapaLabel, etapa.feito && styles.etapaLabelFeita]}>
                {etapa.label}
              </Text>
              <Text style={styles.etapaSub}>{etapa.sub}</Text>
            </View>
          </View>
        ))}

        {/* Previsão */}
        <View style={styles.previsaoBox}>
          <Text style={styles.previsaoLabel}>🕐 Previsão de entrega</Text>
          <Text style={styles.previsaoHora}>11:20 — 11:40</Text>
        </View>

      </ScrollView>

      {/* Botões */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.rotaBtn}
          onPress={() => navigation.navigate('PedidoEmRota')}
        >
          <Text style={styles.rotaBtnText}>Ver no mapa</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelarBtn}>
          <Text style={styles.cancelarBtnText}>Cancelar pedido</Text>
        </TouchableOpacity>
      </View>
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
  content: { padding: 20, paddingBottom: 140 },
  pedidoBox: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pedidoNum: { fontSize: 16, fontWeight: 'bold', color: colors.text },
  pedidoData: { fontSize: 13, color: colors.textGray },
  etapaRow: {
    flexDirection: 'row',
    marginBottom: 0,
  },
  etapaEsquerda: {
    alignItems: 'center',
    marginRight: 16,
    width: 24,
  },
  etapaCirculo: {
    width: 24, height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  etapaCirculoFeito: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  etapaCheck: { color: colors.white, fontSize: 12, fontWeight: 'bold' },
  etapaLinha: {
    width: 2,
    height: 48,
    backgroundColor: colors.border,
  },
  etapaLinhaFeita: { backgroundColor: colors.primary },
  etapaConteudo: { flex: 1, paddingBottom: 24 },
  etapaLabel: { fontSize: 14, fontWeight: 'bold', color: colors.textGray },
  etapaLabelFeita: { color: colors.text },
  etapaSub: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  previsaoBox: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  previsaoLabel: { fontSize: 14, color: colors.primary },
  previsaoHora: { fontSize: 16, fontWeight: 'bold', color: colors.primary },
  footer: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    padding: 20,
    paddingBottom: 36,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderColor: colors.border,
    gap: 10,
  },
  rotaBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  rotaBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
  cancelarBtn: {
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  cancelarBtnText: { color: colors.danger, fontWeight: 'bold', fontSize: 16 },
});