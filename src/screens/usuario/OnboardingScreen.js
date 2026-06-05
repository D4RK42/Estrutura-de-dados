// src/screens/usuario/OnboardingScreen.jsx
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Dimensions
} from 'react-native';
import colors from '../../constants/colors';

// Dados de cada slide — fácil de adicionar mais depois
const slides = [
  {
    id: 1,
    title: 'Seus remédios\nonde você estiver',
    subtitle: 'Peça de farmácias confiáveis\ne receba no conforto da sua casa.',
    emoji: '🛵',
  },
  // Adicione mais slides aqui se quiser
];

const { width } = Dimensions.get('window'); // largura da tela do celular

export default function OnboardingScreen({ navigation }) {
  const [current, setCurrent] = useState(0); // qual slide está ativo

  const isLast = current === slides.length - 1;

  return (
    <View style={styles.container}>
      {/* Área do conteúdo do slide */}
      <View style={styles.slideArea}>
        <Text style={styles.emoji}>{slides[current].emoji}</Text>
        <Text style={styles.title}>{slides[current].title}</Text>
        <Text style={styles.subtitle}>{slides[current].subtitle}</Text>
      </View>

      {/* Pontinhos indicadores de página */}
      <View style={styles.dots}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, i === current && styles.dotActive]}
          />
        ))}
      </View>

      {/* Botões de navegação */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={() => navigation.replace('Login')}>
          <Text style={styles.skipText}>Pular</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => {
            if (isLast) {
              navigation.replace('Login');
            } else {
              setCurrent(current + 1);
            }
          }}
        >
          <Text style={styles.nextText}>
            {isLast ? 'Começar' : 'Próximo'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  slideArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 80,
    marginBottom: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textGray,
    textAlign: 'center',
    lineHeight: 22,
  },
  dots: {
    flexDirection: 'row',  // coloca os pontinhos em linha
    justifyContent: 'center',
    marginBottom: 32,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  dotActive: {
    backgroundColor: colors.primary,
    width: 20, // pontinho ativo é maior
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skipText: {
    fontSize: 15,
    color: colors.textGray,
  },
  nextButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 30,
  },
  nextText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 15,
  },
});