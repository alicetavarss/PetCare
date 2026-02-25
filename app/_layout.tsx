import { Stack } from 'expo-router';
import { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, ActivityIndicator, Alert } from 'react-native';

interface User {
  name: string;
  email: string;
  phone: string;
  password?: string;
}

interface Appointment {
  id: string;
  serviceName: string;
  date: string;
  time: string;
  petName: string;
}

interface AuthContextData {
  signed: boolean;
  user: User | null;
  loading: boolean;
  appointments: Appointment[];
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string, phone: string) => Promise<void>;
  signOut: () => void;
  addAppointment: (appointment: Appointment) => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);
export const useAuth = () => useContext(AuthContext);

export default function Layout() {
  const [user, setUser] = useState<User | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [storageUser, storageAppointments] = await Promise.all([
          AsyncStorage.getItem('@PetCare:user'),
          AsyncStorage.getItem('@PetCare:appointments')
        ]);

        if (storageUser) setUser(JSON.parse(storageUser));
        if (storageAppointments) setAppointments(JSON.parse(storageAppointments));
      } catch (e) {
        console.error("Erro ao carregar dados", e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const signIn = async (email: string, password: string) => {
    const usersJson = await AsyncStorage.getItem('@PetCare:registered_users');
    const registeredUsers: User[] = usersJson ? JSON.parse(usersJson) : [];

    const foundUser = registeredUsers.find(u => u.email === email && u.password === password);

    if (foundUser) {
      await AsyncStorage.setItem('@PetCare:user', JSON.stringify(foundUser));
      setUser(foundUser);
    } else {
      throw new Error("E-mail ou senha incorretos.");
    }
  };

  const signUp = async (name: string, email: string, password: string, phone: string) => {
    const usersJson = await AsyncStorage.getItem('@PetCare:registered_users');
    const registeredUsers: User[] = usersJson ? JSON.parse(usersJson) : [];

    if (registeredUsers.some(u => u.email === email)) {
      throw new Error("Este e-mail já está cadastrado.");
    }

    const newUser = { name, email, phone, password };
    registeredUsers.push(newUser);

    await AsyncStorage.setItem('@PetCare:registered_users', JSON.stringify(registeredUsers));
    await AsyncStorage.setItem('@PetCare:user', JSON.stringify(newUser));
    
    setUser(newUser);
  };

  const addAppointment = async (newApp: Appointment) => {
    const updated = [...appointments, newApp];
    setAppointments(updated);
    await AsyncStorage.setItem('@PetCare:appointments', JSON.stringify(updated));
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('@PetCare:user');
    setUser(null);
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{ signed: !!user, user, loading, appointments, signIn, signUp, signOut, addAppointment }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="forgot-password" />
      </Stack>
    </AuthContext.Provider>
  );
}