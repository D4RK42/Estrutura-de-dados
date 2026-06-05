import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, ScrollView, FlatList
} from 'react-native';
import colors from '../../constants/colors';

const produtos = [
  { id: 1, nome: 'Dipirona 500mg', info: 'com 10 comprimidos', preco: 'AOA 350', farmacia: 'Farmácia Sagrada' },
  { id: 2, nome: 'Dipirona Gotas 500mg/mL', info: 'Frasco 20mL', preco: 'AOA 450', farmacia: 'Multicare' },
  { id: 3, nome: 'Dipirona Sódica 1g', info: 'com 10 comprimidos', preco: 'AOA 550', farmacia: 'Farmácia Sagrada' },
  { id: 4, nome: 'Dipirona 1g', info: 'com 20 comprimidos', preco: 'AOA 700', farmacia: 'Mais Saúde' },
];

const filtros = ['Todos', 'Medicamentos', 'Vitaminas', 'Outros'];

export default function BuscarRemediosScreen({ navigation }) {
  const [busca, setBusca] = useState('');
  const [filtroAtivo, setFiltroAtivo] = useState('Todos');

  const resultados = produtos.filter(p =>
    p.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buscar Remédios</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Barra de busca */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="dipirona"
          placeholderTextColor={colors.textGray}
          value={busca}
          onChangeText={setBusca}
          autoFocus
        />
        <TouchableOpacity style={styles.searchBtn}>
          <Text style={styles.searchIcon}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Filtros */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}
        style={styles.filtrosRow} contentContainerStyle={{ paddingHorizontal: 20 }}>
        {filtros.map(f => (
          <TouchableOpacity
            key={f}
            style={[styles.filtroItem, filtroAtivo === f && styles.filtroAtivo]}
            onPress={() => setFiltroAtivo(f)}
          >
            <Text style={[styles.filtroText, filtroAtivo === f && styles.filtroTextoAtivo]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Resultados */}
      <FlatList
        data={resultados}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('DetalhesProduto', { produto: item })}
          >
            {/* Imagem placeholder */}
            <View style={styles.imgBox}>
              <Text style={styles.imgEmoji}>💊</Text>
            </View>

            <View style={styles.cardInfo}>
              <Text style={styles.cardNome}>{item.nome}</Text>
              <Text style={styles.cardSub}>{item.info}</Text>
              <Text style={styles.cardFarmacia}>📍 {item.farmacia}</Text>
              <Text style={styles.cardPreco}>{item.preco}</Text>
            </View>

            <TouchableOpacity style={styles.addBtn}
              onPress={() => navigation.navigate('DetalhesProduto', { produto: item })}>
              <Text style={styles.addBtnText}>+</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
  },
  backBtn: { fontSize: 24, color: colors.text },
  headerTitle: { fontSize: 17, fontWeight: 'bold', color: colors.text },
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: colors.text,
  },
  searchBtn: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIcon: { fontSize: 18 },
  filtrosRow: { marginBottom: 16 },
  filtroItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.inputBg,
    marginRight: 8,
  },
  filtroAtivo: { backgroundColor: colors.primary },
  filtroText: { fontSize: 13, color: colors.textGray },
  filtroTextoAtivo: { color: colors.white, fontWeight: 'bold' },
  lista: { paddingHorizontal: 20, paddingBottom: 40 },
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
  cardFarmacia: { fontSize: 11, color: colors.textGray, marginTop: 2 },
  cardPreco: { fontSize: 14, fontWeight: 'bold', color: colors.primary, marginTop: 4 },
  addBtn: {
    width: 32, height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { color: colors.white, fontSize: 20, lineHeight: 22 },
});