import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, Modal, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../_layout';
import BannerCarousel from '../../src/components/BannerCarousel';

const { height } = Dimensions.get('window');

const SERVICES_DATA: any = {
  dog: [
    { id: '1', name: 'Banho & Tosa Cão', price: 'R$ 80', icon: 'water-outline', color: '#E3F2FD' },
    { id: '2', name: 'Veterinário Especialista', price: 'R$ 150', icon: 'medkit-outline', color: '#F1F8E9' },
    { id: '3', name: 'Hotelzinho 5 Estrelas', price: 'R$ 120', icon: 'bed-outline', color: '#FFF3E0' },
  ],
  cat: [
    { id: '4', name: 'Banho Terapêutico', price: 'R$ 95', icon: 'color-filter-outline', color: '#F3E5F5' },
    { id: '5', name: 'Veterinário Felino', price: 'R$ 170', icon: 'heart-outline', color: '#FFEBEE' },
    { id: '6', name: 'Cat Sitting VIP', price: 'R$ 90', icon: 'home-outline', color: '#E8F5E9' },
  ]
};

const SERVICES_DETAILS: any = {
  'Banho & Tosa Cão': { 
    desc: 'Tratamento de spa premium com produtos hipoalergênicos e profissionais especializados.', 
    duration: '1h 30min', 
    includes: ['Shampoo Premium', 'Tosa Higiênica', 'Corte de Unhas'],
  },
  'Veterinário Especialista': { 
    desc: 'Consulta detalhada com foco em saúde preventiva e longevidade do seu pet.', 
    duration: '45min', 
    includes: ['Exame Físico', 'Avaliação Dental', 'Prescrição Digital'],
  },
  'Hotelzinho 5 Estrelas': { 
    desc: 'Hospedagem VIP com monitoramento e atividades recreativas.', 
    duration: 'Diária', 
    includes: ['Quarto Climatizado', 'Câmera 24h', 'Passeios Diários'],
  },
  'Banho Terapêutico': { 
    desc: 'Banho especializado para felinos utilizando técnicas de relaxamento e secagem silenciosa.', 
    duration: '1h', 
    includes: ['Escovação de Pelos', 'Limpeza de Ouvidos', 'Corte de Unhas'],
  },
  'Veterinário Felino': { 
    desc: 'Atendimento exclusivo com especialistas que entendem o comportamento único dos gatos.', 
    duration: '50min', 
    includes: ['Avaliação Renal', 'Check-up Bucal', 'Teste de Stress'],
  },
  'Cat Sitting VIP': { 
    desc: 'Cuidado profissional na sua residência para evitar o estresse do deslocamento.', 
    duration: 'Visita de 1h', 
    includes: ['Troca de Areia', 'Alimentação', 'Relatório com Fotos'],
  },
};

export default function Home() {
  const { user, signed } = useAuth();
  const router = useRouter();
  const [petType, setPetType] = useState<'dog' | 'cat'>('dog');
  const [selectedService, setSelectedService] = useState<any>(null);
  const [detailsVisible, setDetailsVisible] = useState(false);

  const handleBooking = (serviceName: string) => {
    if (!signed) {
      Alert.alert("Login Necessário", "Você precisa estar logado para agendar um serviço.", [
        { text: "Depois", style: "cancel" },
        { text: "Entrar", onPress: () => router.push('/login') }
      ]);
      return;
    }
    setDetailsVisible(false);
    router.push({ pathname: "/appointment", params: { serviceName } });
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <View style={styles.logoWrapper}>
              <Image source={require('../../assets/images/logo.png')} style={styles.logo} resizeMode="contain" />
              <Text style={styles.brandName}>PetCare</Text>
            </View>
            <View style={styles.statusArea}>
                {signed ? (
                  <Text style={styles.welcomeText}>Olá, <Text style={styles.userName}>{user?.name.split(' ')[0]}!</Text></Text>
                ) : (
                  <View style={styles.authRow}>
                    <TouchableOpacity style={styles.miniAuthBtn} onPress={() => router.push('/login')}><Text style={styles.authLink}>Entrar</Text></TouchableOpacity>
                    <TouchableOpacity style={[styles.miniAuthBtn, {backgroundColor: '#6200ee'}]} onPress={() => router.push('/signup')}><Text style={[styles.authLink, {color: '#fff'}]}>Cadastrar</Text></TouchableOpacity>
                  </View>
                )}
            </View>
          </View>
          <TouchableOpacity onPress={() => router.push('/profile')} style={styles.profileIcon}>
            <Ionicons name="person-outline" size={22} color="#6200ee" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <BannerCarousel />

        <View style={styles.filterContainer}>
          <TouchableOpacity activeOpacity={0.8} style={[styles.filterButton, petType === 'dog' && styles.filterButtonActive]} onPress={() => setPetType('dog')}>
            <Ionicons name="paw" size={20} color={petType === 'dog' ? '#fff' : '#6200ee'} />
            <Text style={[styles.filterText, petType === 'dog' && styles.filterTextActive]}>Cães</Text>
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.8} style={[styles.filterButton, petType === 'cat' && styles.filterButtonActive]} onPress={() => setPetType('cat')}>
            <Ionicons name="logo-octocat" size={20} color={petType === 'cat' ? '#fff' : '#6200ee'} />
            <Text style={[styles.filterText, petType === 'cat' && styles.filterTextActive]}>Gatos</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Serviços Recomendados</Text>
            <TouchableOpacity onPress={() => router.push('/all-services')}>
              <Text style={styles.seeAllText}>Ver Tudo</Text>
            </TouchableOpacity>
          </View>

          {SERVICES_DATA[petType].map((service: any) => (
            <TouchableOpacity 
              key={service.id} 
              activeOpacity={0.9} 
              style={styles.serviceCard} 
              onPress={() => {setSelectedService(service); setDetailsVisible(true);}}
            >
              <View style={[styles.serviceIconBox, { backgroundColor: service.color }]}><Ionicons name={service.icon as any} size={26} color="#6200ee" /></View>
              <View style={styles.serviceInfo}>
                <Text style={styles.serviceName}>{service.name}</Text>
                <Text style={styles.servicePrice}>A partir de <Text style={styles.priceBold}>{service.price}</Text></Text>
              </View>
              <View style={styles.arrowBtn}><Ionicons name="chevron-forward" size={18} color="#6200ee" /></View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <View style={styles.footerBrandRow}>
            <Text style={styles.footerLogo}>PETCARE</Text>
            <View style={styles.goldBadge}><Text style={styles.goldBadgeText}>PREMIUM</Text></View>
          </View>
          <Text style={styles.footerSlogan}>Excelência em cuidado animal e bem-estar.</Text>
          
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialIcon}><Ionicons name="logo-instagram" size={20} color="#FFF" /></TouchableOpacity>
            <TouchableOpacity style={styles.socialIcon}><Ionicons name="logo-whatsapp" size={20} color="#FFF" /></TouchableOpacity>
          </View>

          <View style={styles.footerDivider} />
          <Text style={styles.copyrightText}>© 2026 PetCare Brasil • Qualidade Garantida</Text>
        </View>
      </ScrollView>

      <Modal animationType="slide" transparent visible={detailsVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalIndicator} />
            {selectedService && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.modalTitle}>{selectedService.name}</Text>
                
                <View style={styles.infoBadge}>
                   <Ionicons name="time-outline" size={16} color="#6200ee" />
                   <Text style={styles.infoBadgeText}>{SERVICES_DETAILS[selectedService.name]?.duration}</Text>
                </View>

                <Text style={styles.descriptionText}>{SERVICES_DETAILS[selectedService.name]?.desc}</Text>
                
                <Text style={styles.subTitle}>O que está incluso:</Text>
                {SERVICES_DETAILS[selectedService.name]?.includes?.map((item: string, index: number) => (
                  <View key={index} style={styles.includeRow}>
                    <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
                    <Text style={styles.includeText}>{item}</Text>
                  </View>
                ))}

                <TouchableOpacity style={styles.primaryActionBtn} onPress={() => handleBooking(selectedService.name)}>
                  <Text style={styles.primaryActionBtnText}>Agendar Agora</Text>
                  <View style={styles.priceTagBtn}><Text style={styles.priceTagText}>{selectedService.price}</Text></View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.secondaryBtn} onPress={() => setDetailsVisible(false)}><Text style={styles.secondaryBtnText}>Voltar</Text></TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2F5' },
  header: { 
    paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20, backgroundColor: '#fff', 
    borderBottomLeftRadius: 30, borderBottomRightRadius: 30, elevation: 8
  },
  headerContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logoWrapper: { flexDirection: 'row', alignItems: 'center' },
  logo: { width: 90, height: 90, marginLeft: -15 },
  brandName: { fontSize: 28, fontWeight: '900', color: '#1A1A1A', marginLeft: -10 },
  statusArea: { marginTop: -20, marginLeft: 5 },
  welcomeText: { fontSize: 16, color: '#555' },
  userName: { fontWeight: 'bold', color: '#1A1A1A' },
  authRow: { flexDirection: 'row', gap: 10, marginTop: 5 },
  miniAuthBtn: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 14, backgroundColor: '#F0F2F5' },
  authLink: { fontSize: 13, fontWeight: '700', color: '#6200ee' },
  profileIcon: { padding: 12, backgroundColor: '#F3E5F5', borderRadius: 18, borderWidth: 1, borderColor: '#E0E0E0' },

  filterContainer: { flexDirection: 'row', gap: 15, marginVertical: 25, paddingHorizontal: 20 },
  filterButton: { 
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', 
    backgroundColor: '#fff', paddingVertical: 16, borderRadius: 25, gap: 10, elevation: 3
  },
  filterButtonActive: { backgroundColor: '#6200ee' },
  filterText: { fontSize: 16, fontWeight: '800', color: '#6200ee' },
  filterTextActive: { color: '#fff' },

  section: { paddingHorizontal: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 22, fontWeight: '900', color: '#1A1A1A' },
  seeAllText: { color: '#6200ee', fontWeight: 'bold', fontSize: 14 },
  
  serviceCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 25, 
    padding: 16, marginBottom: 15, elevation: 4
  },
  serviceIconBox: { width: 60, height: 60, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  serviceInfo: { flex: 1, marginLeft: 15 },
  serviceName: { fontSize: 18, fontWeight: 'bold', color: '#1A1A1A' },
  servicePrice: { fontSize: 14, color: '#777', marginTop: 4 },
  priceBold: { color: '#6200ee', fontWeight: '900' },
  arrowBtn: { backgroundColor: '#F3E5F5', padding: 8, borderRadius: 12 },

  footer: { backgroundColor: '#1A1A1A', padding: 40, borderTopLeftRadius: 40, borderTopRightRadius: 40, marginTop: 40, alignItems: 'center' },
  footerBrandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  footerLogo: { color: '#FFF', fontSize: 20, fontWeight: '900', letterSpacing: 2 },
  goldBadge: { backgroundColor: '#FFD700', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  goldBadgeText: { color: '#1A1A1A', fontSize: 10, fontWeight: '900' },
  footerSlogan: { color: '#888', textAlign: 'center', marginBottom: 20 },
  socialRow: { flexDirection: 'row', gap: 15 },
  socialIcon: { backgroundColor: '#333', padding: 10, borderRadius: 50 },
  footerDivider: { height: 1, backgroundColor: '#333', width: '100%', marginVertical: 25 },
  copyrightText: { color: '#555', fontSize: 12 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 40, borderTopRightRadius: 40, padding: 30, height: height * 0.75 },
  modalIndicator: { width: 40, height: 5, backgroundColor: '#EEE', borderRadius: 10, alignSelf: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 26, fontWeight: '900', color: '#1A1A1A' },
  infoBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3E5F5', alignSelf: 'flex-start', padding: 6, borderRadius: 8, marginVertical: 10 },
  infoBadgeText: { color: '#6200ee', fontWeight: 'bold', marginLeft: 5, fontSize: 12 },
  descriptionText: { fontSize: 16, color: '#666', lineHeight: 24, marginBottom: 20 },
  subTitle: { fontSize: 18, fontWeight: '800', marginBottom: 10 },
  includeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  includeText: { marginLeft: 10, color: '#444' },
  primaryActionBtn: { backgroundColor: '#6200ee', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 10, borderRadius: 25, height: 70, paddingLeft: 25, marginTop: 20 },
  primaryActionBtnText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  priceTagBtn: { backgroundColor: '#fff', paddingHorizontal: 15, height: '100%', borderRadius: 18, justifyContent: 'center' },
  priceTagText: { color: '#6200ee', fontWeight: '900', fontSize: 16 },
  secondaryBtn: { marginTop: 15, alignItems: 'center', padding: 15 },
  secondaryBtnText: { color: '#999', fontWeight: '700', fontSize: 16 }
});