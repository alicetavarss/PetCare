import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../_layout';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';

export default function Profile() {
  const { user, signed, signOut } = useAuth();
  const router = useRouter();
  const isFocused = useIsFocused();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (isFocused && signed) {
      loadAppointments();
    }
  }, [isFocused, signed]);

  const loadAppointments = async () => {
    const data = await AsyncStorage.getItem('@PetSpa:appointments');
    if (data) setAppointments(JSON.parse(data));
  };

  if (!signed) {
    return (
      <View style={styles.center}>
        <Text>Faça login para ver o perfil</Text>
        <TouchableOpacity style={styles.loginBtn} onPress={() => router.push('/login')}>
          <Text style={{color: '#fff'}}>Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}><Text style={styles.avatarText}>{user?.name[0]}</Text></View>
        <Text style={styles.name}>{user?.name}</Text>
        <TouchableOpacity onPress={signOut}><Text style={{color: 'red', marginTop: 10}}>Sair</Text></TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Os Meus Agendamentos 📅</Text>
        {appointments.length === 0 ? (
          <Text style={styles.empty}>Ainda não tens agendamentos.</Text>
        ) : (
          appointments.map((item: any) => (
            <View key={item.id} style={styles.card}>
              <Ionicons name="calendar" size={20} color="#6200ee" />
              <View style={{marginLeft: 10}}>
                <Text style={styles.cardService}>{item.service}</Text>
                <Text style={styles.cardDetails}>Pet: {item.pet} | {item.date} às {item.time}</Text>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loginBtn: { backgroundColor: '#6200ee', padding: 15, borderRadius: 10, marginTop: 10 },
  header: { alignItems: 'center', padding: 40, backgroundColor: '#fff' },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#6200ee', justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: 'bold' },
  name: { fontSize: 22, fontWeight: 'bold', marginTop: 10 },
  section: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  card: { flexDirection: 'row', backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 10, elevation: 2 },
  cardService: { fontWeight: 'bold', fontSize: 16 },
  cardDetails: { color: '#666', fontSize: 13 },
  empty: { textAlign: 'center', color: '#999', marginTop: 20 }
});