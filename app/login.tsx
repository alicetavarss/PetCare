import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from './_layout';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({ email: false, password: false });

  const router = useRouter();
  const { signIn } = useAuth();

  const handleLogin = async () => {
    const emailErr = !email.includes('@');
    const passErr = password.length < 6;
    setErrors({ email: emailErr, password: passErr });

    if (emailErr || passErr) {
        Alert.alert("Erro", "Campos inválidos ou vazios.");
        return;
    }

    setLoading(true);
    try {
      await signIn(email, password);
      router.replace('/');
    } catch (e) {
      Alert.alert("Erro", "E-mail ou senha incorretos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <View style={styles.form}>
        <TextInput 
          style={[styles.input, errors.email && styles.inputError]} 
          placeholder="E-mail" 
          onChangeText={(t) => {setEmail(t); setErrors({...errors, email: false});}} 
          autoCapitalize="none"
        />
        <TextInput 
          style={[styles.input, errors.password && styles.inputError]} 
          placeholder="Senha" 
          onChangeText={(t) => {setPassword(t); setErrors({...errors, password: false});}} 
          secureTextEntry 
        />
        <TouchableOpacity onPress={() => router.push('/forgot-password')}>
          <Text style={styles.forgotText}>Esqueceu a sua senha?</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.btn} onPress={handleLogin} disabled={loading}>
        {loading ? <ActivityIndicator color="#FFF" /> : <Text style={styles.btnText}>Entrar</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, justifyContent: 'center', backgroundColor: '#FFF' },
  title: { fontSize: 32, fontWeight: '900', marginBottom: 40 },
  form: { gap: 15 },
  input: { backgroundColor: '#F0F2F5', padding: 20, borderRadius: 20, borderWidth: 1.5, borderColor: 'transparent' },
  inputError: { borderColor: '#FF5252', backgroundColor: '#FFF5F5' },
  forgotText: { color: '#6200ee', textAlign: 'right', fontWeight: 'bold' },
  btn: { backgroundColor: '#6200ee', padding: 20, borderRadius: 20, alignItems: 'center', marginTop: 20 },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 18 }
});