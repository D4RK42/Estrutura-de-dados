import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

const enderecos = [
  { id: 1, label: 'Casa', rua: 'Rua dos Coqueiros, 123', bairro: 'Maianga, Luanda - Angola', principal: true },
  { id: 2, label: 'Trabalho', rua: 'Av. 4 de Fevereiro, 456', bairro: 'Ingombota, Luanda - Angola', principal: false },
  { id: 3, label: 'Outro', rua: 'Rua da Samba, 789', bairro: 'Kilamba, Luanda - Angola', principal: false },
];

export default function EnderecoScreen({ navigation }) {
  const [selecionado, setSelecionado] = useState(1);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Endereço de Entrega</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>

        {/* Usar localização atual */}
        <TouchableOpacity style={styles.localizacaoBtn}>
          <Text style={styles.localizacaoIcon}>📍</Text>
          <View>
            <Text style={styles.localizacaoTitulo}>Usar minha localização</Text>
            <Text style={styles.localizacaoSub}>Detectamos seu endereço</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Outros endereços</Text>

        {/* Lista de endereços */}
        {enderecos.map(end => (
          <TouchableOpacity
            key={end.id}
            style={[styles.card, selecionado === end.id && styles.cardAtivo]}
            onPress={() => setSelecionado(end.id)}
          >
            <View style={styles.cardLeft}>
              <Text style={styles.cardLabel}>{end.label}</Text>
              <Text style={styles.cardRua}>{end.rua}</Text>
              <Text style={styles.cardBairro}>{end.bairro}</Text>
            </View>

            <View style={styles.cardRight}>
              {/* Círculo de seleção */}
              <View style={[styles.radio, selecionado === end.id && styles.radioAtivo]}>
                {selecionado === end.id && <View style={styles.radioDot} />}
              </View>
              <TouchableOpacity>
                <Text style={styles.editarBtn}>Editar</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}

        {/* Adicionar novo */}
        <TouchableOpacity style={styles.adicionarBtn}>
          <Text style={styles.adicionarText}>+ Adicionar novo endereço</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Botão continuar */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.continuarBtn}
          onPress={() => navigation.navigate('Pagamento')}
        >
          <Text style={styles.continuarBtnText}>Continuar</Text>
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
  content: { padding: 20, paddingBottom: 120 },
  localizacaoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    gap: 12,
  },
  localizacaoIcon: { fontSize: 24 },
  localizacaoTitulo: { fontSize: 14, fontWeight: 'bold', color: colors.primary },
  localizacaoSub: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardAtivo: {
    borderColor: colors.primary,
    backgroundColor: '#F1F8F1',
  },
  cardLeft: { flex: 1 },
  cardLabel: { fontSize: 14, fontWeight: 'bold', color: colors.text, marginBottom: 4 },
  cardRua: { fontSize: 13, color: colors.text },
  cardBairro: { fontSize: 12, color: colors.textGray, marginTop: 2 },
  cardRight: { alignItems: 'center', gap: 8, marginLeft: 12 },
  radio: {
    width: 22, height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioAtivo: { borderColor: colors.primary },
  radioDot: {
    width: 10, height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  editarBtn: { fontSize: 12, color: colors.primary },
  adicionarBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  adicionarText: { color: colors.primary, fontWeight: 'bold', fontSize: 14 },
  footer: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    padding: 20,
    paddingBottom: 36,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  continuarBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  continuarBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
});