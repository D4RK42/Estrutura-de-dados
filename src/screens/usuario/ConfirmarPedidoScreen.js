import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

const itensPedido = [
  { id: 1, nome: 'Dipirona Sódica 1g', preco: 'AOA 550' },
  { id: 2, nome: 'Paracetamol 750mg', preco: 'AOA 300' },
  { id: 3, nome: 'Água Oxigenada 10vol', preco: 'AOA 450' },
];

export default function ConfirmarPedidoScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Confirmar Pedido</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Itens */}
        <Text style={styles.sectionTitle}>Itens do pedido</Text>
        {itensPedido.map(item => (
          <View key={item.id} style={styles.itemRow}>
            <View style={styles.itemEmojiBg}>
              <Text style={styles.itemEmoji}>💊</Text>
            </View>
            <Text style={styles.itemNome}>{item.nome}</Text>
            <Text style={styles.itemPreco}>{item.preco}</Text>
          </View>
        ))}

        {/* Entrega */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Entrega</Text>
        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>📍 Endereço</Text>
          <Text style={styles.infoValor}>Rua dos Coqueiros, 123{'\n'}Maianga, Luanda - Angola</Text>
        </View>

        {/* Pagamento */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Pagamento</Text>
        <View style={styles.infoBox}>
          <Text style={styles.infoValor}>💵 Dinheiro</Text>
        </View>

        {/* Resumo */}
        <View style={styles.resumo}>
          <View style={styles.resumoRow}>
            <Text style={styles.resumoLabel}>Subtotal</Text>
            <Text style={styles.resumoValor}>AOA 1.300</Text>
          </View>
          <View style={styles.resumoRow}>
            <Text style={styles.resumoLabel}>Entrega</Text>
            <Text style={styles.resumoValor}>AOA 400</Text>
          </View>
          <View style={[styles.resumoRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValor}>AOA 1.700</Text>
          </View>
        </View>

      </ScrollView>

      {/* Botão confirmar */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.confirmarBtn}
          onPress={() => navigation.navigate('AcompanharPedido')}
        >
          <Text style={styles.confirmarBtnText}>Confirmar Pedido</Text>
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
  content: { padding: 20, paddingBottom: 120 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: colors.border,
    gap: 12,
  },
  itemEmojiBg: {
    width: 40, height: 40,
    backgroundColor: colors.inputBg,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemEmoji: { fontSize: 20 },
  itemNome: { flex: 1, fontSize: 14, color: colors.text },
  itemPreco: { fontSize: 14, fontWeight: 'bold', color: colors.primary },
  infoBox: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
  },
  infoLabel: { fontSize: 12, color: colors.textGray, marginBottom: 4 },
  infoValor: { fontSize: 14, color: colors.text, lineHeight: 20 },
  resumo: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  resumoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  resumoLabel: { fontSize: 14, color: colors.textGray },
  resumoValor: { fontSize: 14, color: colors.text },
  totalRow: { borderTopWidth: 1, borderColor: colors.border, paddingTop: 8, marginTop: 4 },
  totalLabel: { fontSize: 16, fontWeight: 'bold', color: colors.text },
  totalValor: { fontSize: 16, fontWeight: 'bold', color: colors.primary },
  footer: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    padding: 20,
    paddingBottom: 36,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  confirmarBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  confirmarBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
});