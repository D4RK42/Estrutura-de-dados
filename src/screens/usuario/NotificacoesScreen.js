import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList
} from 'react-native';
import colors from '../../constants/colors';

const notificacoes = [
  { id: 1, emoji: '✅', titulo: 'Seu pedido #12345 foi entregue com sucesso.', tempo: 'há 10 min', lida: false },
  { id: 2, emoji: '🛵', titulo: 'Seu pedido saiu para entrega.', tempo: 'há 20 min', lida: false },
  { id: 3, emoji: '🏷️', titulo: 'Promoção especial disponível! Até 30% OFF em analgésicos.', tempo: 'há 1h', lida: true },
  { id: 4, emoji: '📦', titulo: 'Seu pedido #12344 foi confirmado.', tempo: 'há 1 dia', lida: true },
];

export default function NotificacoesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notificações</Text>
        <TouchableOpacity>
          <Text style={styles.limparBtn}>Limpar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notificacoes}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, !item.lida && styles.cardNaoLida]}
          >
            <View style={styles.emojiBox}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitulo}>{item.titulo}</Text>
              <Text style={styles.cardTempo}>{item.tempo}</Text>
            </View>
            {!item.lida && <View style={styles.dot} />}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
  },
  backBtn: { fontSize: 24, color: colors.text },
  headerTitle: { fontSize: 17, fontWeight: 'bold', color: colors.text },
  limparBtn: { fontSize: 14, color: colors.primary },
  lista: { padding: 20 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 12,
  },
  cardNaoLida: { backgroundColor: '#F1F8F1', borderColor: colors.primary },
  emojiBox: {
    width: 44, height: 44,
    borderRadius: 22,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 22 },
  cardInfo: { flex: 1 },
  cardTitulo: { fontSize: 13, color: colors.text, lineHeight: 18 },
  cardTempo: { fontSize: 12, color: colors.textGray, marginTop: 4 },
  dot: {
    width: 10, height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
});