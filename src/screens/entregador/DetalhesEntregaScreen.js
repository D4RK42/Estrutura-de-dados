import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

export default function DetalhesEntregaScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Entrega #1 de 3</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Info pedido */}
        <View style={styles.pedidoBox}>
          <Text style={styles.pedidoNum}>Pedido #12346</Text>
          <Text style={styles.pedidoFarmacia}>🏥 Farmácia Sagrada</Text>
          <Text style={styles.pedidoEndereco}>
            📍 Rua dos Coqueiros, 123{'\n'}Maianga, Luanda - Angola
          </Text>
        </View>

        {/* Cliente */}
        <Text style={styles.sectionTitle}>Cliente</Text>
        <View style={styles.clienteBox}>
          <Text style={styles.clienteNome}>João Silva</Text>
          <Text style={styles.clienteTelefone}>📞 +244 9XX XXX XXX</Text>
        </View>

        {/* Pagamento */}
        <Text style={styles.sectionTitle}>Pagamento</Text>
        <View style={styles.pagamentoBox}>
          <Text style={styles.pagamentoValor}>💵 Dinheiro</Text>
          <Text style={styles.pagamentoMontante}>AOA 600</Text>
        </View>

        {/* Avaliação do cliente */}
        <Text style={styles.sectionTitle}>Avaliar cliente (opcional)</Text>
        <View style={styles.estrelasRow}>
          {[1, 2, 3, 4, 5].map(i => (
            <Text key={i} style={styles.estrela}>★</Text>
          ))}
        </View>

        {/* Itens */}
        <Text style={styles.sectionTitle}>3 itens</Text>
        {['Dipirona Sódica 1g', 'Paracetamol 750mg', 'Água Oxigenada 10vol'].map((item, i) => (
          <View key={i} style={styles.itemRow}>
            <View style={styles.itemEmojiBg}>
              <Text>💊</Text>
            </View>
            <Text style={styles.itemNome}>{item}</Text>
          </View>
        ))}

      </ScrollView>

      {/* Botões */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.chegouBtn}
          onPress={() => navigation.navigate('EntregaConcluida')}
        >
          <Text style={styles.chegouBtnText}>Cheguei ao local</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.problemaBtn}>
          <Text style={styles.problemaBtnText}>Problema na entrega</Text>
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
    marginBottom: 24,
  },
  pedidoNum: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 8 },
  pedidoFarmacia: { fontSize: 14, color: colors.text, marginBottom: 4 },
  pedidoEndereco: { fontSize: 13, color: colors.textGray, lineHeight: 20 },
  sectionTitle: { fontSize: 15, fontWeight: 'bold', color: colors.text, marginBottom: 10 },
  clienteBox: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  clienteNome: { fontSize: 15, fontWeight: 'bold', color: colors.text },
  clienteTelefone: { fontSize: 13, color: colors.textGray, marginTop: 4 },
  pagamentoBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  pagamentoValor: { fontSize: 14, color: colors.text },
  pagamentoMontante: { fontSize: 16, fontWeight: 'bold', color: colors.primary },
  estrelasRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  estrela: { fontSize: 32, color: '#FFC107' },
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
  itemNome: { fontSize: 14, color: colors.text },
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
  chegouBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  chegouBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
  problemaBtn: {
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  problemaBtnText: { color: colors.danger, fontWeight: 'bold', fontSize: 16 },
});