import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

export default function Booking() {
  const router = useRouter();
  const [petName, setPetName] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    setLoading(true);
    
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Erro", "Permissão de GPS negada");
      setLoading(false);
      return;
    }

    let loc = await Location.getCurrentPositionAsync({});

    const newAppointment = {
      id: Date.now().toString(),
      pet: petName,
      lat: loc.coords.latitude,
      lng: loc.coords.longitude,
      date: new Date().toLocaleDateString()
    };

    try {
      const stored = await AsyncStorage.getItem('@petspa:bookings');
      const data = stored ? JSON.parse(stored) : [];
      data.push(newAppointment);
      await AsyncStorage.setItem('@petspa:bookings', JSON.stringify(data));
      
      Alert.alert("Sucesso!", "Seu pet está na fila do Spa!");
      router.back();
    } catch (e) {
      Alert.alert("Erro ao salvar");
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo Agendamento</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Qual o nome do seu pet?" 
        onChangeText={setPetName}
      />
      <TouchableOpacity 
        style={[styles.button, { backgroundColor: loading ? '#CCC' : '#7159c1' }]} 
        onPress={handleSave}
        disabled={loading}
      >
        <Text style={styles.buttonText}>{loading ? "Salvando..." : "Confirmar com GPS"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 25, backgroundColor: '#FFF' },
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
    input: { borderBottomWidth: 1, borderColor: '#EEE', paddingVertical: 10, fontSize: 18, marginBottom: 30 },
    button: { padding: 20, borderRadius: 15, alignItems: 'center' },
    buttonText: { color: '#FFF', fontWeight: '700' }
});