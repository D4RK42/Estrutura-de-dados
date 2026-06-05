import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity
} from 'react-native';
import colors from '../../constants/colors';

export default function RotaOtimizadaScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Rota Otimizada</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Mapa placeholder */}
      <View style={styles.mapa}>
        <Text style={styles.mapaEmoji}>🗺️</Text>
        <Text style={styles.mapaText}>A melhor rota para suas entregas</Text>
      </View>

      {/* Card inferior */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Rota sugerida</Text>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValor}>3</Text>
            <Text style={styles.statLabel}>Entregas</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValor}>8,2 km</Text>
            <Text style={styles.statLabel}>Distância total</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValor}>45 min</Text>
            <Text style={styles.statLabel}>Tempo estimado</Text>
          </View>
        </View>

        {/* Algoritmo info */}
        <View style={styles.algoritmoBox}>
          <Text style={styles.algoritmoTitulo}>⚡ Cálculo da Melhor Trajetória</Text>
          <Text style={styles.algoritmoItem}>• Algoritmo: Dijkstra</Text>
          <Text style={styles.algoritmoItem}>• Otimização por: distância + tráfego</Text>
          <Text style={styles.algoritmoItem}>• Prioridade: menor tempo de entrega</Text>
        </View>

        <TouchableOpacity
          style={styles.iniciarBtn}
          onPress={() => navigation.navigate('DetalhesEntrega')}
        >
          <Text style={styles.iniciarBtnText}>Iniciar rota</Text>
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
  mapa: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapaEmoji: { fontSize: 64, marginBottom: 12 },
  mapaText: { fontSize: 14, color: colors.textGray },
  card: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 36,
    elevation: 8,
  },
  cardTitulo: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 16 },
  statsRow: { flexDirection: 'row', marginBottom: 16, gap: 8 },
  statItem: {
    flex: 1,
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  statValor: { fontSize: 15, fontWeight: 'bold', color: colors.primary },
  statLabel: { fontSize: 11, color: colors.textGray, marginTop: 4, textAlign: 'center' },
  algoritmoBox: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  algoritmoTitulo: { fontSize: 13, fontWeight: 'bold', color: colors.primary, marginBottom: 8 },
  algoritmoItem: { fontSize: 12, color: colors.textGray, lineHeight: 22 },
  iniciarBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  iniciarBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
});