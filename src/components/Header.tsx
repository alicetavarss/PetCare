import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BlurView } from 'expo-blur'; 
import { Ionicons } from '@expo/vector-icons';

export function Header() {
  return (
    <BlurView intensity={80} tint="light" style={styles.headerContainer}>
      <View style={styles.content}>
        <View>
          <Text style={styles.brand}>PetSpa</Text>
          <View style={styles.dot} /> 
        </View>
        
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person-circle-outline" size={28} color="#B8B5FF" />
        </TouchableOpacity>
      </View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 110,
    paddingTop: 50, 
    zIndex: 10,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  brand: {
    fontSize: 22,
    fontWeight: '800',
    color: '#4A4A4A',
    letterSpacing: -0.5,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#AEE1E1', 
    marginTop: -2,
    marginLeft: 2,
  },
  profileButton: {
    backgroundColor: '#FFF',
    padding: 8,
    borderRadius: 15,
    shadowColor: '#B8B5FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
});