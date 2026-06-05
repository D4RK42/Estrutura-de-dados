import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch
} from 'react-native';
import colors from '../../constants/colors';

const categorias = ['Todos', 'Medicamentos', 'Vitaminas', 'Higiene', 'Outros'];

export default function FiltrosScreen({ navigation }) {
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');
  const [entregaRapida, setEntregaRapida] = useState(false);
  const [somenteOfertas, setSomenteOfertas] = useState(false);
  const [precoMax, setPrecoMax] = useState(5000);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Filtros de Busca</Text>
        <TouchableOpacity onPress={() => {
          setCategoriaAtiva('Todos');
          setEntregaRapida(false);
          setSomenteOfertas(false);
          setPrecoMax(5000);
        }}>
          <Text style={styles.limparBtn}>Limpar filtros</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Categoria */}
        <Text style={styles.sectionTitle}>Categoria</Text>
        <View style={styles.categoriasWrap}>
          {categorias.map(c => (
            <TouchableOpacity
              key={c}
              style={[styles.categoriaItem, categoriaAtiva === c && styles.categoriaAtiva]}
              onPress={() => setCategoriaAtiva(c)}
            >
              <Text style={[styles.categoriaText, categoriaAtiva === c && styles.categoriaTextAtivo]}>
                {c}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Faixa de preço */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Faixa de preço</Text>
        <Text style={styles.precoLabel}>Qualquer preço</Text>
        <View style={styles.precoBarContainer}>
          <View style={styles.precoBar}>
            <View style={[styles.precoBarFill, { width: `${(precoMax / 10000) * 100}%` }]} />
          </View>
        </View>
        <View style={styles.precoRangeRow}>
          <Text style={styles.precoRangeText}>AOA 0</Text>
          <Text style={styles.precoRangeText}>AOA {precoMax.toLocaleString()}</Text>
        </View>

        {/* Farmácia */}
        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Farmácia</Text>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardLabel}>Todas as farmácias</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Switches */}
        <View style={styles.switchCard}>
          <Text style={styles.switchLabel}>⚡ Entrega rápida</Text>
          <Switch
            value={entregaRapida}
            onValueChange={setEntregaRapida}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.white}
          />
        </View>

        <View style={styles.switchCard}>
          <Text style={styles.switchLabel}>🏷️ Somente ofertas</Text>
          <Switch
            value={somenteOfertas}
            onValueChange={setSomenteOfertas}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.white}
          />
        </View>

      </ScrollView>

      {/* Botão aplicar */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.aplicarBtn}
          onPress={() => navigation.navigate('BuscarRemedios')}
        >
          <Text style={styles.aplicarBtnText}>Aplicar filtros</Text>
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
  limparBtn: { fontSize: 13, color: colors.danger },
  content: { padding: 20, paddingBottom: 120 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  categoriasWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  categoriaItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoriaAtiva: { backgroundColor: colors.primary, borderColor: colors.primary },
  categoriaText: { fontSize: 13, color: colors.textGray },
  categoriaTextAtivo: { color: colors.white, fontWeight: 'bold' },
  precoLabel: { fontSize: 13, color: colors.textGray, marginBottom: 12 },
  precoBarContainer: { marginBottom: 8 },
  precoBar: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
  },
  precoBarFill: {
    height: 6,
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  precoRangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  precoRangeText: { fontSize: 12, color: colors.textGray },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  cardLabel: { flex: 1, fontSize: 14, color: colors.text },
  arrow: { fontSize: 22, color: colors.textGray },
  switchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  switchLabel: { fontSize: 14, color: colors.text },
  footer: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    padding: 20,
    paddingBottom: 36,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  aplicarBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  aplicarBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
});