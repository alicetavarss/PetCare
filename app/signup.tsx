import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from './_layout';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errs, setErrs] = useState({ name: false, email: false, phone: false, password: false });

  const router = useRouter();
  const { signUp } = useAuth();

  const handleSignup = async () => {
    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
    const e = {
        name: !nameRegex.test(name) || name.trim().length < 11,
        email: !email.includes('@'),
        phone: phone.length < 10,
        password: password.length < 6
    };
    setErrs(e);

    if (Object.values(e).some(v => v)) {
        Alert.alert("Erro", "Preencha todos os campos corretamente (Nome min. 11 letras).");
        return;
    }

    try {
      await signUp(name, email, password, phone);
      router.replace('/');
    } catch (err: any) {
      Alert.alert("Erro", err.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastro</Text>
      <View style={styles.form}>
        <TextInput style={[styles.input, errs.name && styles.error]} placeholder="Nome Completo" onChangeText={setName} />
        <TextInput style={[styles.input, errs.email && styles.error]} placeholder="E-mail" onChangeText={setEmail} autoCapitalize="none" />
        <TextInput style={[styles.input, errs.phone && styles.error]} placeholder="Telefone" onChangeText={setPhone} keyboardType="phone-pad" />
        <TextInput style={[styles.input, errs.password && styles.error]} placeholder="Senha (min. 6)" onChangeText={setPassword} secureTextEntry />
      </View>
      <TouchableOpacity style={styles.btn} onPress={handleSignup}>
        <Text style={styles.btnText}>Criar Conta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30, paddingTop: 60, backgroundColor: '#FFF' },
  title: { fontSize: 32, fontWeight: '900', marginBottom: 30 },
  form: { gap: 12 },
  input: { backgroundColor: '#F0F2F5', padding: 18, borderRadius: 18, borderWidth: 1.5, borderColor: 'transparent' },
  error: { borderColor: '#FF5252' },
  btn: { backgroundColor: '#6200ee', padding: 20, borderRadius: 20, alignItems: 'center', marginTop: 30 },
  btnText: { color: '#FFF', fontWeight: 'bold' }
});