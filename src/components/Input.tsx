import React from 'react';
import { 
  View, 
  TextInput, 
  StyleSheet, 
  Text, 
  TextInputProps 
} from 'react-native';

// Definimos o que o nosso componente precisa
interface InputProps extends TextInputProps {
  label: string;
}

export function Input({ label, ...rest }: InputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput 
        style={styles.input} 
        placeholderTextColor="#A0A0A0"
        {...rest} // Isso passa todas as propriedades como 'placeholder' e 'value'
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8CD8', // Lavanda do PetSpa
    marginBottom: 8,
    marginLeft: 15,
  },
  input: {
    backgroundColor: '#FFF',
    height: 60,
    borderRadius: 30, // Formato Cápsula 💊
    paddingHorizontal: 25,
    fontSize: 16,
    color: '#4A4A4A',
    // Sombra "Soft"
    shadowColor: '#B8B5FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 2,
  },
});