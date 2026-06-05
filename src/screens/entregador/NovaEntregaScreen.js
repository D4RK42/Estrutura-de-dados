import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

export default function NovaEntregaScreen({ navigation, route }) {
  const entrega = route.params?.entrega || {
    pedido: '#12346',
    farmacia: 'Farmácia Sagrada',
    distancia: '2,4 km',
    valor: 'AOA 600',
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nova Entrega</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Info do pedido */}
        <View style={styles.pedidoBox}>
          <Text style={styles.pedidoNum}>Pedido {entrega.pedido}</Text>
          <Text style={styles.pedidoFarmacia}>🏥 {entrega.farmacia}</Text>
          <Text style={styles.pedidoEndereco}>
            📍 Rua dos Coqueiros, 123{'\n'}Maianga, Luanda - Angola
          </Text>
        </View>

        {/* Detalhes */}
        <View style={styles.detalhesRow}>
          <View style={styles.detalheCard}>
            <Text style={styles.detalheValor}>3</Text>
            <Text style={styles.detalheLabel}>Entregas</Text>
          </View>
          <View style={styles.detalheCard}>
            <Text style={styles.detalheValor}>{entrega.distancia}</Text>
            <Text style={styles.detalheLabel}>Distância total</Text>
          </View>
          <View style={styles.detalheCard}>
            <Text style={styles.detalheValor}>45 min</Text>
            <Text style={styles.detalheLabel}>Tempo estimado</Text>
          </View>
        </View>

        {/* Itens */}
        <Text style={styles.sectionTitle}>3 itens</Text>
        {['Dipirona Sódica 1g', 'Paracetamol 750mg', 'Água Oxigenada 10vol'].map((item, i) => (
          <View key={i} style={styles.itemRow}>
            <View style={styles.itemEmojiBg}>
              <Text style={styles.itemEmoji}>💊</Text>
            </View>
            <Text style={styles.itemNome}>{item}</Text>
          </View>
        ))}

        {/* Pagamento */}
        <View style={styles.pagamentoBox}>
          <Text style={styles.pagamentoLabel}>Pagamento</Text>
          <Text style={styles.pagamentoValor}>💵 Dinheiro</Text>
        </View>

        {/* Distância e valor */}
        <View style={styles.valorBox}>
          <View style={styles.valorRow}>
            <Text style={styles.valorLabel}>Distância</Text>
            <Text style={styles.valorTexto}>{entrega.distancia}</Text>
          </View>
          <View style={styles.valorRow}>
            <Text style={styles.valorLabel}>Valor da entrega</Text>
            <Text style={styles.valorDestaque}>{entrega.valor}</Text>
          </View>
        </View>

      </ScrollView>

      {/* Botões */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.aceitarBtn}
          onPress={() => navigation.navigate('RotaOtimizada')}
        >
          <Text style={styles.aceitarBtnText}>Aceitar entrega</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.recusarBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.recusarBtnText}>Recusar</Text>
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
    marginBottom: 16,
  },
  pedidoNum: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 8 },
  pedidoFarmacia: { fontSize: 14, color: colors.text, marginBottom: 4 },
  pedidoEndereco: { fontSize: 13, color: colors.textGray, lineHeight: 20 },
  detalhesRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  detalheCard: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  detalheValor: { fontSize: 15, fontWeight: 'bold', color: colors.primary },
  detalheLabel: { fontSize: 11, color: colors.textGray, marginTop: 4, textAlign: 'center' },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8,
    gap: 12,
  },
  itemEmojiBg: {
    width: 36, height: 36,
    backgroundColor: colors.inputBg,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemEmoji: { fontSize: 18 },
  itemNome: { fontSize: 14, color: colors.text },
  pagamentoBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
    marginVertical: 16,
  },
  pagamentoLabel: { fontSize: 14, color: colors.textGray },
  pagamentoValor: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  valorBox: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  valorRow: { flexDirection: 'row', justifyContent: 'space-between' },
  valorLabel: { fontSize: 14, color: colors.textGray },
  valorTexto: { fontSize: 14, color: colors.text },
  valorDestaque: { fontSize: 16, fontWeight: 'bold', color: colors.primary },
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
  aceitarBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  aceitarBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
  recusarBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  recusarBtnText: { color: colors.textGray, fontWeight: 'bold', fontSize: 16 },
});