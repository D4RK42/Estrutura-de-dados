import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform,
  ScrollView, ActivityIndicator, Alert
} from 'react-native';
import colors from '../../constants/colors';

export default function LoginScreen({ navigation }) {
  const [tab, setTab] = useState('login');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false); // controla o botão de loading

  const handleLogin = async () => {
  navigation.replace('Home');  
  };

  const handleCadastro = async () => {
  navigation.replace('Home'); 
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoRow}>
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>✚</Text>
          </View>
          <Text style={styles.logoText}>FarmaEntregas</Text>
        </View>

        <Text style={styles.title}>Bem-vindo!</Text>
        <Text style={styles.subtitle}>Entre para continuar</Text>

        {/* Abas */}
        <View style={styles.tabs}>
          {['login', 'cadastro'].map((t) => (
            <TouchableOpacity
              key={t}
              style={[styles.tab, tab === t && styles.tabActive]}
              onPress={() => setTab(t)}
            >
              <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>
                {t === 'login' ? 'Entrar' : 'Criar conta'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Campo nome só aparece no cadastro */}
        {tab === 'cadastro' && (
          <TextInput
            style={styles.input}
            placeholder="Seu nome completo"
            placeholderTextColor={colors.textGray}
            value={nome}
            onChangeText={setNome}
            autoCapitalize="words"
          />
        )}

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={colors.textGray}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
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

        {tab === 'login' && (
          <TouchableOpacity>
            <Text style={styles.forgotText}>Esqueci minha senha</Text>
          </TouchableOpacity>
        )}

        {/* Botão com loading */}
        <TouchableOpacity
          style={[styles.loginBtn, loading && { opacity: 0.7 }]}
          onPress={tab === 'login' ? handleLogin : handleCadastro}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.loginBtnText}>
              {tab === 'login' ? 'Entrar' : 'Criar conta'}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setTab(tab === 'login' ? 'cadastro' : 'login')}>
          <Text style={styles.registerText}>
            {tab === 'login' ? 'Não tem conta? ' : 'Já tem conta? '}
            <Text style={{ color: colors.primary, fontWeight: 'bold' }}>
              {tab === 'login' ? 'Cadastre-se' : 'Entrar'}
            </Text>
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
  style={styles.entregadorBtn}
  onPress={() => navigation.navigate('LoginEntregador')}
>
  <Text style={styles.entregadorBtnText}>🛵 Sou entregador</Text>
</TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
entregadorBtn: {
  marginTop: 16,
  padding: 14,
  borderRadius: 30,
  borderWidth: 1,
  borderColor: colors.primary,
  alignItems: 'center',
},
entregadorBtnText: {
  color: colors.primary,
  fontWeight: 'bold',
  fontSize: 15,
},

  container: {
    flexGrow: 1,
    backgroundColor: colors.background,
    padding: 24,
    paddingTop: 60,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  logoBox: {
    width: 40, height: 40, borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 10,
  },
  logoIcon: { fontSize: 20, color: colors.white },
  logoText: { fontSize: 20, fontWeight: 'bold', color: colors.primary },
  title: { fontSize: 26, fontWeight: 'bold', color: colors.text, marginBottom: 4 },
  subtitle: { fontSize: 14, color: colors.textGray, marginBottom: 24 },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: colors.border,
    marginBottom: 24,
  },
  tab: { flex: 1, paddingBottom: 12, alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: colors.primary },
  tabText: { fontSize: 15, color: colors.textGray },
  tabTextActive: { color: colors.primary, fontWeight: 'bold' },
  input: {
    backgroundColor: colors.inputBg,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: colors.text,
    marginBottom: 12,
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  eyeBtn: { position: 'absolute', right: 14, padding: 4 },
  forgotText: {
    color: colors.primary, fontSize: 13,
    textAlign: 'right', marginBottom: 24,
  },
  loginBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30, padding: 16,
    alignItems: 'center', marginBottom: 24,
    marginTop: 8,
  },
  loginBtnText: { color: colors.white, fontWeight: 'bold', fontSize: 16 },
  registerText: { textAlign: 'center', color: colors.textGray, fontSize: 14 },
});