import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Success() {
  const router = useRouter();
  const { service } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name="checkmark-done-circle" size={100} color="#4CAF50" />
      </View>
      
      <Text style={styles.title}>Agendamento realizado com sucesso!</Text>
      <Text style={styles.subtitle}>
        O serviço de **{service}** foi reservado para o seu pet.
      </Text>

      <TouchableOpacity 
        style={styles.button} 
        onPress={() => router.replace('/(tabs)')}
      >
        <Text style={styles.buttonText}>Voltar para Início</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        onPress={() => router.replace('/profile')}
      >
        <Text style={styles.linkText}>Ver meus agendamentos</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', padding: 30 },
  iconCircle: { marginBottom: 30 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 15 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 40, lineHeight: 22 },
  button: { backgroundColor: '#6200ee', paddingVertical: 18, paddingHorizontal: 40, borderRadius: 15, width: '100%', alignItems: 'center', marginBottom: 20 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  linkText: { color: '#6200ee', fontWeight: '600', fontSize: 15 }
});