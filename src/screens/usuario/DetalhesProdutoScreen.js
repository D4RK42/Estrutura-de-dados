import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

export default function DetalhesProdutoScreen({ navigation, route }) {
  // route.params recebe os dados passados pela tela anterior
  const { produto } = route.params || {
    produto: {
      nome: 'Dipirona Sódica 1g',
      info: 'com 10 comprimidos',
      preco: 'AOA 550',
      farmacia: 'Farmácia Sagrada',
    }
  };

  const [quantidade, setQuantidade] = useState(1);
  const preco = parseInt(produto.preco.replace(/\D/g, ''));

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconBtn}>
            <Text>🤍</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Text>↗️</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Imagem do produto */}
        <View style={styles.imgContainer}>
          <Text style={styles.imgEmoji}>💊</Text>
        </View>

        <View style={styles.content}>
          {/* Info básica */}
          <Text style={styles.nome}>{produto.nome}</Text>
          <Text style={styles.info}>{produto.info}</Text>

          {/* Avaliação */}
          <View style={styles.ratingRow}>
            <Text style={styles.stars}>⭐ 4.8</Text>
            <Text style={styles.ratingCount}>(128 avaliações)</Text>
          </View>

          {/* Preço e quantidade */}
          <View style={styles.precoRow}>
            <Text style={styles.preco}>{produto.preco}</Text>
            <View style={styles.quantRow}>
              <TouchableOpacity
                style={styles.quantBtn}
                onPress={() => quantidade > 1 && setQuantidade(quantidade - 1)}
              >
                <Text style={styles.quantBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.quantNum}>{quantidade}</Text>
              <TouchableOpacity
                style={styles.quantBtn}
                onPress={() => setQuantidade(quantidade + 1)}
              >
                <Text style={styles.quantBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Descrição */}
          <Text style={styles.sectionTitle}>Descrição</Text>
          <Text style={styles.descricao}>
            Analgésico e antitérmico. Alívio rápido para dores e febre.
            Indicado para adultos e crianças acima de 15 anos.
          </Text>

          {/* Farmácia */}
          <View style={styles.farmaciaBox}>
            <Text style={styles.sectionTitle}>Farmácia disponível</Text>
            <View style={styles.farmaciaRow}>
              <Text style={styles.farmaciaEmoji}>🏥</Text>
              <View>
                <Text style={styles.farmaciaNome}>{produto.farmacia}</Text>
                <Text style={styles.farmaciaInfo}>
                  Entrega em até 60 min • 2,4 km
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Botão adicionar */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('Carrinho')}
        >
          <Text style={styles.addBtnText}>
            Adicionar ao carrinho • AOA {preco * quantidade}
          </Text>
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
  headerActions: { flexDirection: 'row', gap: 8 },
  iconBtn: {
    width: 36, height: 36,
    borderRadius: 18,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imgContainer: {
    height: 200,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  imgEmoji: { fontSize: 80 },
  content: { paddingHorizontal: 20 },
  nome: { fontSize: 22, fontWeight: 'bold', color: colors.text, marginBottom: 4 },
  info: { fontSize: 14, color: colors.textGray, marginBottom: 8 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 6 },
  stars: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  ratingCount: { fontSize: 13, color: colors.textGray },
  precoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  preco: { fontSize: 24, fontWeight: 'bold', color: colors.primary },
  quantRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  quantBtn: {
    width: 36, height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantBtnText: { fontSize: 20, color: colors.text },
  quantNum: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 8 },
  descricao: { fontSize: 14, color: colors.textGray, lineHeight: 22, marginBottom: 24 },
  farmaciaBox: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 100,
  },
  farmaciaRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  farmaciaEmoji: { fontSize: 28 },
  farmaciaNome: { fontSize: 14, fontWeight: 'bold', color: colors.text },
  farmaciaInfo: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  footer: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    padding: 20,
    paddingBottom: 36,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  addBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  addBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
});