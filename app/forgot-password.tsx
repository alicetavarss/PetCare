import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const router = useRouter();

  const handleRecover = () => {
    if (email && name.length >= 11 && phone.length >= 10) {
      Alert.alert("Sucesso", "Dados validados! Link de recuperação enviado para o e-mail.");
      router.back();
    } else {
      Alert.alert("Erro", "Dados incompatíveis ou incompletos.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recuperar Senha</Text>
      <View style={styles.form}>
        <TextInput style={styles.input} placeholder="E-mail" onChangeText={setEmail} />
        <TextInput style={styles.input} placeholder="Nome Completo" onChangeText={setName} />
        <TextInput style={styles.input} placeholder="Telefone" onChangeText={setPhone} />
      </View>
      <TouchableOpacity style={styles.btn} onPress={handleRecover}>
        <Text style={styles.btnText}>Validar Dados</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  form: { gap: 15 },
  input: { backgroundColor: '#F0F2F5', padding: 20, borderRadius: 20 },
  btn: { backgroundColor: '#6200ee', padding: 20, borderRadius: 20, alignItems: 'center', marginTop: 20 },
  btnText: { color: '#FFF', fontWeight: 'bold' }
});