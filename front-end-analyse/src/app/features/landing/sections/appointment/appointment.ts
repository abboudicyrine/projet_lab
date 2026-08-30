import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { TextareaModule } from 'primeng/textarea';

import { LABORATORY_DATA } from '../../../../core/data/laboratory.data';
import { LABORATORY_SERVICES_DATA } from '../../../../core/data/services.data';
import { AppointmentRequest } from '../../../../core/model/appointment.model';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    ButtonModule,
    RippleModule,
    TextareaModule
  ],
  templateUrl: './appointment.html',
  styleUrl: './appointment.scss',
})
export class Appointment implements OnInit {
  public labData = LABORATORY_DATA;
  public availableServices = LABORATORY_SERVICES_DATA.filter(s => s.active);

  public appointmentForm!: FormGroup;
  public isSubmitted = false;
  public successMessage: string | null = null;
  public minDate: string = '';

  public availableTimeSlots: string[] = [
    '07:30', '08:00', '08:30', '09:00', '09:30', '10:00',
    '10:30', '11:00', '11:30', '12:00', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    const today = new Date();
    this.minDate = today.toISOString().split('T')[0];

    this.appointmentForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9\s+]{8,15}$/)]],
      email: ['', [Validators.email]],
      service: ['', [Validators.required]],
      preferredDate: ['', [Validators.required]],
      preferredTime: ['', [Validators.required]],
      message: ['', [Validators.maxLength(500)]],
      consent: [false, [Validators.requiredTrue]]
    });
  }

  public isFieldInvalid(fieldName: string): boolean {
    const field = this.appointmentForm.get(fieldName);
    return !!(field && field.invalid && (field.touched || this.isSubmitted));
  }

  public onSubmit(): void {
    this.isSubmitted = true;

    if (this.appointmentForm.valid) {
      const formData: AppointmentRequest = {
        fullName: this.appointmentForm.value.fullName,
        phone: this.appointmentForm.value.phone,
        email: this.appointmentForm.value.email || undefined,
        service: this.appointmentForm.value.service,
        preferredDate: this.appointmentForm.value.preferredDate,
        preferredTime: this.appointmentForm.value.preferredTime,
        message: this.appointmentForm.value.message || undefined,
        createdAt: new Date().toISOString()
      };

      this.successMessage = `Merci ${formData.fullName}. Votre demande de rendez-vous pour le ${formData.preferredDate} à ${formData.preferredTime} a bien été transmise à M6LAB. Nous vous recontacterons sous peu au ${formData.phone}.`;

      this.appointmentForm.reset({
        fullName: '',
        phone: '',
        email: '',
        service: '',
        preferredDate: '',
        preferredTime: '',
        message: '',
        consent: false
      });
      this.isSubmitted = false;

      setTimeout(() => {
        this.successMessage = null;
      }, 10000);
    }
  }
}
