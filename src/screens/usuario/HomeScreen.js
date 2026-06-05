// src/screens/usuario/HomeScreen.jsx
import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, TextInput
} from 'react-native';
import colors from '../../constants/colors';

// Dados fictícios — depois vêm da API
const categories = [
  { id: 1, label: 'Dor e Febre', emoji: '🤒' },
  { id: 2, label: 'Gripe', emoji: '🤧' },
  { id: 3, label: 'Antibióticos', emoji: '💊' },
  { id: 4, label: 'Vitaminas', emoji: '🍊' },
];

const pharmacies = [
  { id: 1, name: 'Farmácia Sagrada' },
  { id: 2, name: 'Multicare' },
  { id: 3, name: 'Farmácia Ângela' },
  { id: 4, name: 'Mais Saúde' },
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.wrapper}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.location}>📍 Luanda, Angola ▾</Text>
            <Text style={styles.greeting}>Olá, João! 👋</Text>
            <Text style={styles.greetingSub}>Como podemos ajudar hoje?</Text>
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        </View>

        {/* Barra de busca */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('BuscarRemedios')}
          activeOpacity={0.8}
        >
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchPlaceholder}>Buscar remédios, marcas...</Text>
        </TouchableOpacity>

        {/* Banner de destaque */}
        <View style={styles.banner}>
          <View>
            <Text style={styles.bannerTitle}>Entrega rápida</Text>
            <Text style={styles.bannerSub}>em até 60 min</Text>
          </View>
          <Text style={styles.bannerEmoji}>🛵</Text>
        </View>

        {/* Categorias */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categorias</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        {/* ScrollView horizontal para as categorias */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={styles.categoriesRow}>
          {categories.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryItem}>
              <Text style={styles.categoryEmoji}>{cat.emoji}</Text>
              <Text style={styles.categoryLabel}>{cat.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Farmácias parceiras */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Farmácias parceiras</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={styles.pharmaciesRow}>
          {pharmacies.map((p) => (
            <TouchableOpacity key={p.id} style={styles.pharmacyItem}>
              <View style={styles.pharmacyLogo}>
                <Text style={{ fontSize: 20 }}>🏥</Text>
              </View>
              <Text style={styles.pharmacyName}>{p.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Oferta da semana */}
        <View style={styles.offerBanner}>
          <Text style={styles.offerTitle}>🔥 Ofertas da semana</Text>
          <Text style={styles.offerSub}>Até 30% OFF em selecionados</Text>
        </View>

        <View style={{ height: 100 }} />{/* espaço pro tab bar */}
      </ScrollView>

      {/* Tab Bar inferior */}
      <View style={styles.tabBar}>
       {[
  { icon: '🏠', label: 'Início', tela: 'Home', ativo: true },
  { icon: '📋', label: 'Pedidos', tela: 'AcompanharPedido' },
  { icon: '❤️', label: 'Favoritos', tela: 'Favoritos' },
  { icon: '👤', label: 'Perfil', tela: 'Perfil' },
].map((tab) => (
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
  wrapper: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, paddingHorizontal: 20 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 56,
    marginBottom: 16,
  },
  location: { fontSize: 13, color: colors.textGray, marginBottom: 4 },
  greeting: { fontSize: 22, fontWeight: 'bold', color: colors.text },
  greetingSub: { fontSize: 14, color: colors.textGray },
  bellBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.inputBg,
    alignItems: 'center', justifyContent: 'center',
  },
  bellIcon: { fontSize: 18 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    gap: 8,
  },
  searchIcon: { fontSize: 16 },
  searchPlaceholder: { color: colors.textGray, fontSize: 14 },
  banner: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  bannerTitle: { fontSize: 18, fontWeight: 'bold', color: colors.white },
  bannerSub: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  bannerEmoji: { fontSize: 40 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.text },
  seeAll: { fontSize: 13, color: colors.primary },
  categoriesRow: { marginBottom: 24 },
  categoryItem: {
    alignItems: 'center',
    marginRight: 16,
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 12,
    width: 80,
  },
  categoryEmoji: { fontSize: 28, marginBottom: 4 },
  categoryLabel: { fontSize: 11, color: colors.text, textAlign: 'center' },
  pharmaciesRow: { marginBottom: 24 },
  pharmacyItem: {
    alignItems: 'center',
    marginRight: 16,
    width: 80,
  },
  pharmacyLogo: {
    width: 56, height: 56,
    borderRadius: 28,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  pharmacyName: { fontSize: 11, color: colors.text, textAlign: 'center' },
  offerBanner: {
    backgroundColor: '#FFF3E0',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  offerTitle: { fontSize: 16, fontWeight: 'bold', color: '#E65100' },
  offerSub: { fontSize: 13, color: '#BF360C', marginTop: 4 },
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