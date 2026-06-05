import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity
} from 'react-native';
import colors from '../../constants/colors';

export default function PedidoEmRotaScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pedido em Rota</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Mapa placeholder */}
      <View style={styles.mapa}>
        <Text style={styles.mapaEmoji}>🗺️</Text>
        <Text style={styles.mapaText}>Mapa da rota</Text>
        <Text style={styles.mapaSubText}>Integração com mapa em breve</Text>
      </View>

      {/* Info do entregador */}
      <View style={styles.card}>
        <Text style={styles.cardTitulo}>Seu pedido está a caminho</Text>

        <View style={styles.entregadorRow}>
          <View style={styles.entregadorAvatar}>
            <Text style={styles.entregadorEmoji}>👤</Text>
          </View>
          <View style={styles.entregadorInfo}>
            <Text style={styles.entregadorNome}>Carlos Ferreira</Text>
            <View style={styles.ratingRow}>
              <Text style={styles.stars}>⭐ 4.9</Text>
            </View>
          </View>
          <View style={styles.entregadorAcoes}>
            <TouchableOpacity style={styles.acaoBtn}>
              <Text style={styles.acaoEmoji}>📞</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.acaoBtn}>
              <Text style={styles.acaoEmoji}>💬</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.chegadaBox}>
          <Text style={styles.chegadaLabel}>Chega em aprox.</Text>
          <Text style={styles.chegadaTempo}>10 min</Text>
        </View>

        <TouchableOpacity
          style={styles.detalhesBtn}
          onPress={() => navigation.navigate('PedidoEntregue')}
        >
          <Text style={styles.detalhesBtnText}>Ver detalhes do pedido</Text>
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
  mapaText: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  mapaSubText: { fontSize: 13, color: colors.textGray, marginTop: 4 },
  card: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 36,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  cardTitulo: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 16 },
  entregadorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  entregadorAvatar: {
    width: 48, height: 48,
    borderRadius: 24,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  entregadorEmoji: { fontSize: 24 },
  entregadorInfo: { flex: 1 },
  entregadorNome: { fontSize: 15, fontWeight: 'bold', color: colors.text },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  stars: { fontSize: 13, color: colors.text },
  entregadorAcoes: { flexDirection: 'row', gap: 8 },
  acaoBtn: {
    width: 40, height: 40,
    borderRadius: 20,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acaoEmoji: { fontSize: 18 },
  chegadaBox: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  chegadaLabel: { fontSize: 14, color: colors.textGray },
  chegadaTempo: { fontSize: 20, fontWeight: 'bold', color: colors.primary },
  detalhesBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  detalhesBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
});