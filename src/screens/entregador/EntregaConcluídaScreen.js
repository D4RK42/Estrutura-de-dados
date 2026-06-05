import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity
} from 'react-native';
import colors from '../../constants/colors';

export default function EntregaConcluídaScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>

        {/* Ícone sucesso */}
        <View style={styles.sucessoCirculo}>
          <Text style={styles.sucessoCheck}>✓</Text>
        </View>
        <Text style={styles.titulo}>Entrega Concluída!</Text>
        <Text style={styles.sub}>
          Pedido #12346{'\n'}Farmácia Sagrada
        </Text>

        {/* Ganho desta entrega */}
        <View style={styles.ganhoBox}>
          <Text style={styles.ganhoLabel}>Você ganhou</Text>
          <Text style={styles.ganhoValor}>AOA 600</Text>
        </View>

      </View>

      {/* Botões */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.proximaBtn}
          onPress={() => navigation.navigate('DetalhesEntrega')}
        >
          <Text style={styles.proximaBtnText}>Próxima entrega</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.ganhosBtn}
          onPress={() => navigation.navigate('Ganhos')}
        >
          <Text style={styles.ganhosBtnText}>Ver meus ganhos</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  sucessoCirculo: {
    width: 100, height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  sucessoCheck: { fontSize: 48, color: colors.white },
  titulo: { fontSize: 26, fontWeight: 'bold', color: colors.text, marginBottom: 8 },
  sub: { fontSize: 15, color: colors.textGray, textAlign: 'center', lineHeight: 22, marginBottom: 32 },
  ganhoBox: {
    backgroundColor: '#E8F5E9',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '100%',
  },
  ganhoLabel: { fontSize: 14, color: colors.textGray, marginBottom: 4 },
  ganhoValor: { fontSize: 32, fontWeight: 'bold', color: colors.primary },
  footer: {
    padding: 20,
    paddingBottom: 36,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderColor: colors.border,
    gap: 10,
  },
  proximaBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  proximaBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
  ganhosBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
  },
  ganhosBtnText: { color: colors.primary, fontWeight: 'bold', fontSize: 16 },
});