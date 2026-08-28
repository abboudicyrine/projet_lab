import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { RippleModule } from 'primeng/ripple';
import { CheckboxModule } from 'primeng/checkbox';
import { LABORATORY_DATA } from '../../../../core/data/laboratory.data';
import { LABORATORY_SERVICES_DATA } from '../../../../core/data/services.data';
import { AppointmentRequest } from '../../../../core/model/appointment.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Textarea,
    RippleModule,
    CheckboxModule
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements OnInit {
  private fb = inject(FormBuilder);

  public labData = LABORATORY_DATA;
  public availableServices = LABORATORY_SERVICES_DATA.filter(s => s.active);

  public appointmentForm!: FormGroup;
  public isSubmitted = false;
  public successMessage: string | null = null;

  public minDate: string = new Date().toISOString().split('T')[0];

  public availableTimeSlots: string[] = [
    '07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00',
    '10:30', '11:00', '11:30', '14:00', '14:30', '15:00',
    '15:30', '16:00', '16:30', '17:00', '17:30', '18:00'
  ];

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.appointmentForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^(\+?216\s?)?[0-9\s\-]{8,12}$/)]],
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
    return !!(field && field.invalid && (field.touched || field.dirty || this.isSubmitted));
  }

  public onSubmit(): void {
    this.isSubmitted = true;

    if (this.appointmentForm.invalid) {
      this.appointmentForm.markAllAsTouched();
      return;
    }

    const formValue = this.appointmentForm.value;

    const request: AppointmentRequest = {
      fullName: formValue.fullName.trim(),
      phone: formValue.phone.trim(),
      email: formValue.email ? formValue.email.trim() : undefined,
      service: formValue.service,
      preferredDate: formValue.preferredDate,
      preferredTime: formValue.preferredTime,
      message: formValue.message ? formValue.message.trim() : undefined,
      createdAt: new Date().toISOString()
    };

    console.log('Demande de rendez-vous M6LAB enregistrée:', request);

    this.successMessage = 'Votre demande de rendez-vous M6LAB a bien été enregistrée ! Nous vous recontacterons très rapidement pour la confirmer.';
    this.isSubmitted = false;
    this.appointmentForm.reset();

    setTimeout(() => {
      this.successMessage = null;
    }, 6000);
  }
}
