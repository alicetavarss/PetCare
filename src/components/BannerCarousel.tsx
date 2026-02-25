import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// É crucial pegar a largura da tela para o cálculo do scroll
const { width } = Dimensions.get('window');

const BANNERS = [
  { id: '1', title: 'Assinatura\nPetSpa', subtitle: 'Mimos exclusivos mensais.', color: '#7E57C2', icon: 'sparkles-outline' },
  { id: '2', title: 'Saúde em\nDia', subtitle: 'Check-ups com especialistas.', color: '#26C6DA', icon: 'heart-outline' },
  { id: '3', title: 'Banho de\nEstrela', subtitle: 'Seu pet sempre radiante.', color: '#FFA726', icon: 'sunny-outline' }
];

export default function BannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Função para atualizar a bolinha indicadora
  const handleScroll = (event: any) => {
    const scrollOffset = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollOffset / width);
    setActiveIndex(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        pagingEnabled // Faz o "imã" para parar em cada banner
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16} // Melhora a performance do scroll
        decelerationRate="fast"
        snapToInterval={width} // Garante que ele trave exatamente na largura da tela
        snapToAlignment="center"
      >
        {BANNERS.map((banner) => (
          <View key={banner.id} style={styles.wrapper}>
            <View style={[styles.card, { backgroundColor: banner.color }]}>
              <View style={styles.textContent}>
                <Text style={styles.title}>{banner.title}</Text>
                <Text style={styles.subtitle}>{banner.subtitle}</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>CONHECER</Text>
                </View>
              </View>
              <Ionicons name={banner.icon as any} size={110} color="#fff" style={styles.icon} />
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Indicadores (Bolinhas) */}
      <View style={styles.pagination}>
        {BANNERS.map((_, i) => (
          <View 
            key={i} 
            style={[
              styles.dot, 
              activeIndex === i ? styles.activeDot : { opacity: 0.3 }
            ]} 
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    marginVertical: 10,
    width: width // Garante que o container ocupe a tela toda
  },
  wrapper: { 
    width: width, // OBRIGATÓRIO: Cada item deve ter exatamente a largura da tela
    paddingHorizontal: 20 
  },
  card: { 
    height: 160, 
    borderRadius: 35, 
    padding: 25, 
    flexDirection: 'row', 
    ...Platform.select({ 
      ios: { shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 10, shadowOffset: { width: 0, height: 5 } }, 
      android: { elevation: 8 } 
    }) 
  },
  textContent: { flex: 1, justifyContent: 'center' },
  title: { color: '#fff', fontSize: 26, fontWeight: '900', lineHeight: 28 },
  subtitle: { color: '#fff', fontSize: 13, opacity: 0.9, marginTop: 8, fontWeight: '500' },
  badge: { backgroundColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, alignSelf: 'flex-start', marginTop: 15 },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '900', letterSpacing: 1 },
  icon: { position: 'absolute', right: -15, bottom: -20, opacity: 0.25 },
  pagination: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    marginTop: 15 
  },
  dot: { 
    width: 6, 
    height: 6, 
    borderRadius: 3, 
    backgroundColor: '#6200ee', 
    marginHorizontal: 3 
  },
  activeDot: { 
    width: 22, 
    backgroundColor: '#6200ee' 
  }
});