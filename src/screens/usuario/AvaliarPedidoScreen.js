import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput
} from 'react-native';
import colors from '../../constants/colors';

export default function AvaliarPedidoScreen({ navigation }) {
  const [notaPedido, setNotaPedido] = useState(0);
  const [notaEntregador, setNotaEntregador] = useState(0);
  const [comentario, setComentario] = useState('');

  const Estrelas = ({ nota, onPress }) => (
    <View style={styles.estrelasRow}>
      {[1, 2, 3, 4, 5].map(i => (
        <TouchableOpacity key={i} onPress={() => onPress(i)}>
          <Text style={[styles.estrela, i <= nota && styles.estrelaAtiva]}>★</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Avaliar Pedido</Text>
        <View style={{ width: 32 }} />
      </View>

      <View style={styles.content}>

        {/* Avaliação do pedido */}
        <Text style={styles.pergunta}>Como foi sua experiência?</Text>
        <Estrelas nota={notaPedido} onPress={setNotaPedido} />

        {/* Label */}
        {notaPedido > 0 && (
          <Text style={styles.notaLabel}>
            {['', 'Ruim', 'Regular', 'Bom', 'Ótimo', 'Excelente'][notaPedido]}
          </Text>
        )}

        {/* Avaliação do entregador */}
        <Text style={[styles.pergunta, { marginTop: 32 }]}>Avalie o entregador</Text>
        <View style={styles.entregadorRow}>
          <View style={styles.entregadorAvatar}>
            <Text style={styles.entregadorEmoji}>👤</Text>
          </View>
          <View>
            <Text style={styles.entregadorNome}>Carlos Ferreira</Text>
            <Estrelas nota={notaEntregador} onPress={setNotaEntregador} />
          </View>
        </View>

        {/* Comentário */}
        <Text style={[styles.pergunta, { marginTop: 32 }]}>
          Deixe um comentário (opcional)
        </Text>
        <TextInput
          style={styles.comentarioInput}
          placeholder="Escreva aqui..."
          placeholderTextColor={colors.textGray}
          value={comentario}
          onChangeText={setComentario}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>

      {/* Botão enviar */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.enviarBtn, notaPedido === 0 && styles.enviarBtnDisabled]}
          onPress={() => navigation.navigate('Home')}
          disabled={notaPedido === 0}
        >
          <Text style={styles.enviarBtnText}>Enviar avaliação</Text>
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
  content: { flex: 1, padding: 24 },
  pergunta: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 12 },
  estrelasRow: { flexDirection: 'row', gap: 8 },
  estrela: { fontSize: 36, color: colors.border },
  estrelaAtiva: { color: '#FFC107' },
  notaLabel: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: 'bold',
    marginTop: 8,
  },
  entregadorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  entregadorAvatar: {
    width: 52, height: 52,
    borderRadius: 26,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entregadorEmoji: { fontSize: 26 },
  entregadorNome: { fontSize: 14, fontWeight: 'bold', color: colors.text, marginBottom: 6 },
  comentarioInput: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: colors.text,
    height: 100,
  },
  footer: {
    padding: 20,
    paddingBottom: 36,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderColor: colors.border,
  },
  enviarBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  enviarBtnDisabled: { opacity: 0.5 },
  enviarBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
});