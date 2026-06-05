import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import colors from '../../constants/colors';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding'); // replace evita voltar pro Splash
    }, 2500);

    return () => clearTimeout(timer); // limpa o timer se sair da tela
  }, []);

  return (
    <View style={styles.container}>
      {/* Ícone/logo — substitua pela sua imagem depois */}
      <View style={styles.logoBox}>
        <Text style={styles.logoIcon}>✚</Text>
      </View>

      <Text style={styles.title}>FarmaEntregas</Text>
      <Text style={styles.subtitle}>
        Seus remédios, entregues{'\n'}com cuidado e rapidez.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,                        // ocupa toda a tela
    backgroundColor: colors.primary,
    alignItems: 'center',           // centraliza horizontalmente
    justifyContent: 'center',       // centraliza verticalmente
  },
  logoBox: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoIcon: {
    fontSize: 40,
    color: colors.primary,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.white,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    lineHeight: 22,
  },
});