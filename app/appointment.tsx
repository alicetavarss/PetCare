import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Appointment() {
  const router = useRouter();
  const { serviceName } = useLocalSearchParams();
  
  const [petName, setPetName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');

  const handleConfirm = async () => {
    if (!petName.trim() || !date.trim() || !time.trim()) {
      Alert.alert("Campos Obrigatórios", "Por favor, preencha o nome do pet, data e horário.");
      return;
    }

    try {
  
      const newAppointment = {
        id: Math.random().toString(36).substr(2, 9),
        service: serviceName,
        pet: petName,
        date,
        time,
        notes,
        status: 'Confirmado'
      };
      const savedData = await AsyncStorage.getItem('@PetSpa:appointments');
      const appointments = savedData ? JSON.parse(savedData) : [];
      appointments.push(newAppointment);
      
      await AsyncStorage.setItem('@PetSpa:appointments', JSON.stringify(appointments));

     
      router.push({
        pathname: "/success",
        params: { service: serviceName }
      });

    } catch (e) {
      Alert.alert("Erro", "Ocorreu um erro ao guardar o seu agendamento.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Novo Agendamento</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.serviceTitle}>{serviceName}</Text>
          <Text style={styles.subtitle}>Preencha os dados abaixo para confirmar.</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Nome do Pet 🐾</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: Luna" 
              value={petName} 
              onChangeText={setPetName} 
            />

            <Text style={styles.label}>Data escolhida</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: 15 de Outubro" 
              value={date} 
              onChangeText={setDate} 
            />

            <Text style={styles.label}>Horário</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: 10:30" 
              value={time} 
              onChangeText={setTime} 
            />

            <Text style={styles.label}>Observações para o Spa</Text>
            <TextInput 
              style={[styles.input, styles.textArea]} 
              placeholder="Alguma recomendação especial?" 
              multiline 
              numberOfLines={4}
              value={notes} 
              onChangeText={setNotes} 
            />

            <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
              <Text style={styles.confirmButtonText}>Confirmar o Agendamento</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20, paddingTop: 40, gap: 15 },
  headerTitle: { fontSize: 18, color: '#666' },
  content: { padding: 20 },
  serviceTitle: { fontSize: 26, fontWeight: 'bold', color: '#6200ee' },
  subtitle: { fontSize: 14, color: '#999', marginBottom: 30 },
  form: { width: '100%' },
  label: { fontSize: 14, fontWeight: 'bold', color: '#444', marginBottom: 8 },
  input: { backgroundColor: '#f8f9fa', padding: 15, borderRadius: 12, marginBottom: 20, borderWidth: 1, borderColor: '#eee' },
  textArea: { height: 100, textAlignVertical: 'top' },
  confirmButton: { backgroundColor: '#6200ee', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 10, elevation: 3 },
  confirmButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});