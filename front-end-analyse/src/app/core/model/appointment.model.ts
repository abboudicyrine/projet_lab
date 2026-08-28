export interface AppointmentRequest {
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  createdAt?: string;
}
