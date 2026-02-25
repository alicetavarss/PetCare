export type PetStackParamList = {
  Login: undefined;
  Home: undefined;
  Booking: { serviceName: string }; // Passa o serviço escolhido para o agendamento
  Details: { id: string };
};

export interface PetAppointment {
  id: string;
  petName: string;
  service: string;
  coords: {
    latitude: number;
    longitude: number;
  };
  date: string;
}