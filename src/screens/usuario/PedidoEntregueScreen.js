import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

export default function PedidoEntregueScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        {/* Ícone de sucesso */}
        <View style={styles.sucessoBox}>
          <View style={styles.sucessoCirculo}>
            <Text style={styles.sucessoCheck}>✓</Text>
          </View>
          <Text style={styles.sucessoTitulo}>Pedido Entregue!</Text>
          <Text style={styles.sucessoSub}>
            Seu pedido foi entregue com sucesso.{'\n'}Esperamos que tenha gostado do serviço.
          </Text>
        </View>

        {/* Detalhes */}
        <View style={styles.detalhesBox}>
          <Text style={styles.detalhesTitulo}>Detalhes do pedido</Text>
          <View style={styles.detalhesRow}>
            <Text style={styles.detalhesLabel}>Pedido</Text>
            <Text style={styles.detalhesValor}>#12345</Text>
          </View>
          <View style={styles.detalhesRow}>
            <Text style={styles.detalhesLabel}>Data</Text>
            <Text style={styles.detalhesValor}>12 Mai, 10:30</Text>
          </View>
          <View style={[styles.detalhesRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total pago</Text>
            <Text style={styles.totalValor}>AOA 1.700</Text>
          </View>
        </View>

      </ScrollView>

      {/* Botões */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.avaliarBtn}
          onPress={() => navigation.navigate('AvaliarPedido')}
        >
          <Text style={styles.avaliarBtnText}>Avaliar pedido</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.novoBtn}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.novoBtnText}>Fazer novo pedido</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingTop: 80, paddingBottom: 140 },
  sucessoBox: { alignItems: 'center', marginBottom: 40 },
  sucessoCirculo: {
    width: 100, height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  sucessoCheck: { fontSize: 48, color: colors.white },
  sucessoTitulo: { fontSize: 24, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  sucessoSub: { fontSize: 14, color: colors.textGray, textAlign: 'center', lineHeight: 22 },
  detalhesBox: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
  },
  detalhesTitulo: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  detalhesRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  detalhesLabel: { fontSize: 14, color: colors.textGray },
  detalhesValor: { fontSize: 14, color: colors.text },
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
    gap: 10,
  },
  avaliarBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  avaliarBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
  novoBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  novoBtnText: { color: colors.primary, fontWeight: 'bold', fontSize: 16 },
});