import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform, ScrollView
} from 'react-native';
import colors from '../../constants/colors';

export default function LoginEntregadorScreen({ navigation }) {
  const [telefone, setTelefone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        {/* Logo */}
        <View style={styles.logoBox}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoIcon}>✚</Text>
          </View>
          <Text style={styles.logoTitle}>FarmaEntregas</Text>
          <Text style={styles.logoSub}>Entregador</Text>
        </View>

        <Text style={styles.title}>Entre para começar</Text>

        {/* Campos */}
        <TextInput
          style={styles.input}
          placeholder="Telefone"
          placeholderTextColor={colors.textGray}
          value={telefone}
          onChangeText={setTelefone}
          keyboardType="phone-pad"
        />

        <View style={styles.passwordRow}>
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0 }]}
            placeholder="Senha"
            placeholderTextColor={colors.textGray}
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity
            style={styles.eyeBtn}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Text>{showPassword ? '🙈' : '👁️'}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity>
          <Text style={styles.forgotText}>Esqueci minha senha</Text>
        </TouchableOpacity>

        {/* Botão entrar */}
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.replace('EntregadorHome')}
        >
          <Text style={styles.loginBtnText}>Entrar</Text>
        </TouchableOpacity>

        {/* Google */}
        <TouchableOpacity style={styles.googleBtn}>
          <Text style={styles.googleBtnText}>🔵 Continuar com Google</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.usuarioText}>
            Sou usuário?{' '}
            <Text style={{ color: colors.primary, fontWeight: 'bold' }}>
              Entrar como cliente
            </Text>
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.background,
    padding: 24,
    paddingTop: 60,
  },
  logoBox: { alignItems: 'center', marginBottom: 40 },
  logoCircle: {
    width: 72, height: 72,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  logoIcon: { fontSize: 36, color: colors.white },
  logoTitle: { fontSize: 22, fontWeight: 'bold', color: colors.primary },
  logoSub: {
    fontSize: 13,
    color: colors.white,
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 3,
    borderRadius: 10,
    marginTop: 4,
  },
  title: { fontSize: 16, color: colors.textGray, marginBottom: 24, textAlign: 'center' },
  input: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: colors.text,
    marginBottom: 12,
  },
  passwordRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  eyeBtn: { position: 'absolute', right: 14, padding: 4 },
  forgotText: { color: colors.primary, fontSize: 13, textAlign: 'right', marginBottom: 24 },
  loginBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  loginBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
  googleBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 30,
    padding: 14,
    alignItems: 'center',
    marginBottom: 24,
  },
  googleBtnText: { fontSize: 14, color: colors.text },
  usuarioText: { textAlign: 'center', color: colors.textGray, fontSize: 14 },
});