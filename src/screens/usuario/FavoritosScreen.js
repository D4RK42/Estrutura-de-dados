import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  FlatList, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

const produtosFav = [
  { id: 1, nome: 'Dipirona Sódica 1g', preco: 'AOA 550', farmacia: 'Farmácia Sagrada' },
  { id: 2, nome: 'Paracetamol 750mg', preco: 'AOA 300', farmacia: 'Multicare' },
  { id: 3, nome: 'Omeprazol 20mg', preco: 'AOA 400', farmacia: 'Mais Saúde' },
  { id: 4, nome: 'Losartana 50mg', preco: 'AOA 350', farmacia: 'Farmácia Sagrada' },
];

const farmaciasFav = [
  { id: 1, nome: 'Farmácia Sagrada', distancia: '2,4 km' },
  { id: 2, nome: 'Multicare', distancia: '3,1 km' },
];

export default function FavoritosScreen({ navigation }) {
  const [aba, setAba] = useState('produtos');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favoritos</Text>
      </View>

      {/* Abas */}
      <View style={styles.tabs}>
        {['produtos', 'farmacias'].map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, aba === t && styles.tabAtiva]}
            onPress={() => setAba(t)}
          >
            <Text style={[styles.tabText, aba === t && styles.tabTextAtivo]}>
              {t === 'produtos' ? 'Produtos' : 'Farmácias'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {aba === 'produtos' ? (
        <FlatList
          data={produtosFav}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('DetalhesProduto', { produto: item })}
            >
              <View style={styles.imgBox}>
                <Text style={styles.imgEmoji}>💊</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardNome}>{item.nome}</Text>
                <Text style={styles.cardFarmacia}>🏥 {item.farmacia}</Text>
                <Text style={styles.cardPreco}>{item.preco}</Text>
              </View>
              <TouchableOpacity>
                <Text style={styles.heartIcon}>❤️</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      ) : (
        <FlatList
          data={farmaciasFav}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.lista}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card}>
              <View style={styles.imgBox}>
                <Text style={styles.imgEmoji}>🏥</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardNome}>{item.nome}</Text>
                <Text style={styles.cardFarmacia}>📍 {item.distancia}</Text>
              </View>
              <TouchableOpacity>
                <Text style={styles.heartIcon}>❤️</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}

      {/* Tab bar */}
      <View style={styles.tabBar}>
        {[
          { icon: '🏠', label: 'Início', tela: 'Home' },
          { icon: '📋', label: 'Pedidos', tela: 'AcompanharPedido' },
          { icon: '❤️', label: 'Favoritos', tela: 'Favoritos', ativo: true },
          { icon: '👤', label: 'Perfil', tela: 'Perfil' },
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
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: colors.text },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: colors.border,
    marginHorizontal: 20,
    marginBottom: 8,
  },
  tab: { flex: 1, paddingBottom: 12, alignItems: 'center' },
  tabAtiva: { borderBottomWidth: 2, borderBottomColor: colors.primary },
  tabText: { fontSize: 15, color: colors.textGray },
  tabTextAtivo: { color: colors.primary, fontWeight: 'bold' },
  lista: { padding: 20, paddingBottom: 100 },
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
    width: 52, height: 52,
    backgroundColor: colors.inputBg,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  imgEmoji: { fontSize: 26 },
  cardInfo: { flex: 1 },
  cardNome: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  cardFarmacia: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  cardPreco: { fontSize: 14, fontWeight: 'bold', color: colors.primary, marginTop: 4 },
  heartIcon: { fontSize: 20 },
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