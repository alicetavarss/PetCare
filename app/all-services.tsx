import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const ALL_SERVICES = [
  { id: '1', name: 'Banho & Tosa Cão', category: 'Cães', price: 'R$ 80', icon: 'water' },
  { id: '2', name: 'Veterinário Especialista', category: 'Saúde', price: 'R$ 150', icon: 'medkit' },
  { id: '3', name: 'Hotelzinho 5 Estrelas', category: 'Hospedagem', price: 'R$ 120', icon: 'bed' },
  { id: '4', name: 'Banho Gato', category: 'Gatos', price: 'R$ 95', icon: 'color-filter' },
  { id: '5', name: 'Vacinação em Dia', category: 'Saúde', price: 'R$ 70', icon: 'shield-checkmark' },
  { id: '6', name: 'Adestramento', category: 'Educação', price: 'R$ 200', icon: 'ribbon' },
  { id: '7', name: 'Passeio Individual', category: 'Cães', price: 'R$ 45', icon: 'walk' },
  { id: '8', name: 'Cat Sitting', category: 'Gatos', price: 'R$ 90', icon: 'home' },
];

export default function AllServices() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [filteredServices, setFilteredServices] = useState(ALL_SERVICES);

  const handleSearch = (text: string) => {
    setSearch(text);
    const filtered = ALL_SERVICES.filter(item => 
      item.name.toLowerCase().includes(text.toLowerCase()) || 
      item.category.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredServices(filtered);
  };

  const renderServiceItem = ({ item }: any) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => router.push({ pathname: "/appointment", params: { serviceName: item.name } })}
    >
      <View style={styles.iconBox}>
        <Ionicons name={item.icon as any} size={24} color="#6200ee" />
      </View>
      <View style={styles.info}>
        <Text style={styles.categoryText}>{item.category}</Text>
        <Text style={styles.nameText}>{item.name}</Text>
        <Text style={styles.priceText}>{item.price}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#CCC" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.title}>Todos os Serviços</Text>
      </View>

      {/* BUSCA */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#999" />
        <TextInput 
          style={styles.searchInput}
          placeholder="O que seu pet precisa hoje?"
          value={search}
          onChangeText={handleSearch}
        />
      </View>

      {/* LISTA */}
      <FlatList 
        data={filteredServices}
        keyExtractor={(item) => item.id}
        renderItem={renderServiceItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum serviço encontrado.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FB' },
  header: { 
    paddingTop: 60, paddingHorizontal: 25, paddingBottom: 20, 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF' 
  },
  backBtn: { marginRight: 15 },
  title: { fontSize: 22, fontWeight: '900', color: '#1A1A1A' },
  searchContainer: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    margin: 20, paddingHorizontal: 15, borderRadius: 15, height: 55,
    elevation: 3, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 16 },
  listContent: { paddingHorizontal: 20, paddingBottom: 40 },
  card: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF',
    padding: 15, borderRadius: 20, marginBottom: 12,
    borderWidth: 1, borderColor: '#F0F0F0'
  },
  iconBox: { 
    width: 50, height: 50, borderRadius: 15, 
    backgroundColor: '#F3E5F5', justifyContent: 'center', alignItems: 'center' 
  },
  info: { flex: 1, marginLeft: 15 },
  categoryText: { fontSize: 12, color: '#6200ee', fontWeight: 'bold', textTransform: 'uppercase' },
  nameText: { fontSize: 16, fontWeight: 'bold', color: '#1A1A1A' },
  priceText: { fontSize: 14, color: '#777', marginTop: 2 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#999', fontSize: 16 }
});