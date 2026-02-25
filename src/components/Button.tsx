import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  TouchableOpacityProps 
} from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
}

export function Button({ title, ...rest }: ButtonProps) {
  return (
    <TouchableOpacity 
      style={styles.container} 
      activeOpacity={0.8} 
      {...rest}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#B8B5FF', // Nosso Lavanda principal
    height: 60,
    borderRadius: 30, // Formato cápsula para combinar com os inputs 💊
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 10,
    // Sombra para dar profundidade
    shadowColor: '#B8B5FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 5,
  },
  text: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});