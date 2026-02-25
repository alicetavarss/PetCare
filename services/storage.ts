import AsyncStorage from '@react-native-async-storage/async-storage';
import { PetAppointment } from '../src/types/navigation';

const STORAGE_KEY = '@petspa:appointments';

export const storage = {
  async save(appointment: PetAppointment): Promise<void> {
    const current = await this.getAll();
    const data = JSON.stringify([...current, appointment]);
    await AsyncStorage.setItem(STORAGE_KEY, data);
  },

  async getAll(): Promise<PetAppointment[]> {
    const res = await AsyncStorage.getItem(STORAGE_KEY);
    return res ? JSON.parse(res) : [];
  }
};