import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  FlatList, Alert
} from 'react-native';
import colors from '../../constants/colors';

const itensIniciais = [
  { id: 1, nome: 'Dipirona Sódica 1g', info: '10ml', preco: 550, quantidade: 1 },
  { id: 2, nome: 'Paracetamol 750mg', info: '10 comprimidos', preco: 300, quantidade: 1 },
  { id: 3, nome: 'Água Oxigenada 10vol', info: 'Farmax', preco: 450, quantidade: 1 },
];

export default function CarrinhoScreen({ navigation }) {
  const [itens, setItens] = useState(itensIniciais);

  const alterarQuantidade = (id, delta) => {
    setItens(itens.map(item => {
      if (item.id === id) {
        const novaQtd = item.quantidade + delta;
        if (novaQtd < 1) return item; // não deixa ir abaixo de 1
        return { ...item, quantidade: novaQtd };
      }
      return item;
    }));
  };

  const removerItem = (id) => {
    Alert.alert('Remover', 'Remover item do carrinho?', [
      { text: 'Cancelar' },
      { text: 'Remover', onPress: () => setItens(itens.filter(i => i.id !== id)) },
    ]);
  };

  const subtotal = itens.reduce((acc, i) => acc + i.preco * i.quantidade, 0);
  const entrega = 400;
  const total = subtotal + entrega;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Carrinho</Text>
        <TouchableOpacity>
          <Text style={styles.editBtn}>Editar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={itens}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.imgBox}>
              <Text style={styles.imgEmoji}>💊</Text>
            </View>

            <View style={styles.cardInfo}>
              <Text style={styles.cardNome}>{item.nome}</Text>
              <Text style={styles.cardSub}>{item.info}</Text>
              <Text style={styles.cardPreco}>AOA {item.preco * item.quantidade}</Text>
            </View>

            <View style={styles.quantRow}>
              <TouchableOpacity
                style={styles.quantBtn}
                onPress={() => alterarQuantidade(item.id, -1)}
              >
                <Text style={styles.quantBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantNum}>{item.quantidade}</Text>
              <TouchableOpacity
                style={styles.quantBtn}
                onPress={() => alterarQuantidade(item.id, 1)}
              >
                <Text style={styles.quantBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.resumo}>
            <Text style={styles.resumoTitulo}>Resumo</Text>
            <View style={styles.resumoRow}>
              <Text style={styles.resumoLabel}>Subtotal</Text>
              <Text style={styles.resumoValor}>AOA {subtotal.toLocaleString()}</Text>
            </View>
            <View style={styles.resumoRow}>
              <Text style={styles.resumoLabel}>Entrega</Text>
              <Text style={styles.resumoValor}>AOA {entrega}</Text>
            </View>
            <View style={[styles.resumoRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValor}>AOA {total.toLocaleString()}</Text>
            </View>
          </View>
        }
      />

      {/* Botão finalizar */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.finalizarBtn}
          onPress={() => navigation.navigate('Endereco')}
        >
          <Text style={styles.finalizarBtnText}>Finalizar pedido</Text>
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
  editBtn: { fontSize: 14, color: colors.primary },
  lista: { padding: 20, paddingBottom: 120 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  imgBox: {
    width: 56, height: 56,
    backgroundColor: colors.inputBg,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  imgEmoji: { fontSize: 28 },
  cardInfo: { flex: 1 },
  cardNome: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  cardSub: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  cardPreco: { fontSize: 14, fontWeight: 'bold', color: colors.primary, marginTop: 4 },
  quantRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  quantBtn: {
    width: 28, height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantBtnText: { fontSize: 16, color: colors.text },
  quantNum: { fontSize: 15, fontWeight: 'bold', color: colors.text },
  resumo: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  resumoTitulo: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  resumoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  resumoLabel: { fontSize: 14, color: colors.textGray },
  resumoValor: { fontSize: 14, color: colors.text },
  totalRow: {
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingTop: 8,
    marginTop: 4,
  },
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
  finalizarBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  finalizarBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
});