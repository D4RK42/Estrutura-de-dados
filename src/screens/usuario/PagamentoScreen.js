import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

const metodos = [
  { id: 1, label: 'Dinheiro', sub: 'Pagar ao entregador', emoji: '💵' },
  { id: 2, label: 'Multicaixa Express', sub: '', emoji: '📱' },
  { id: 3, label: 'Transferência Bancária', sub: '', emoji: '🏦' },
  { id: 4, label: 'Cartão de Crédito/Débito', sub: 'Em breve', emoji: '💳' },
];

export default function PagamentoScreen({ navigation }) {
  const [selecionado, setSelecionado] = useState(1);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pagamento</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Método de pagamento</Text>

        {metodos.map(m => (
          <TouchableOpacity
            key={m.id}
            style={[styles.card, selecionado === m.id && styles.cardAtivo]}
            onPress={() => setSelecionado(m.id)}
            disabled={m.sub === 'Em breve'}
          >
            <Text style={styles.metodoEmoji}>{m.emoji}</Text>
            <View style={styles.metodoInfo}>
              <Text style={styles.metodoLabel}>{m.label}</Text>
              {m.sub ? <Text style={styles.metodoSub}>{m.sub}</Text> : null}
            </View>
            <View style={[styles.radio, selecionado === m.id && styles.radioAtivo]}>
              {selecionado === m.id && <View style={styles.radioDot} />}
            </View>
          </TouchableOpacity>
        ))}

        {/* Resumo */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Resumo do pedido</Text>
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

      {/* Botão continuar */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continuarBtn}
          onPress={() => navigation.navigate('ConfirmarPedido')}
        >
          <Text style={styles.continuarBtnText}>Continuar</Text>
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  cardAtivo: { borderColor: colors.primary, backgroundColor: '#F1F8F1' },
  metodoEmoji: { fontSize: 24 },
  metodoInfo: { flex: 1 },
  metodoLabel: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  metodoSub: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  radio: {
    width: 22, height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioAtivo: { borderColor: colors.primary },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  resumo: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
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
  continuarBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  continuarBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
});