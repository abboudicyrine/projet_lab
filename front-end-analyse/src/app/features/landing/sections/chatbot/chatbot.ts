import { Component, OnInit, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LABORATORY_DATA } from '../../../../core/data/laboratory.data';
import { LABORATORY_SERVICES_DATA } from '../../../../core/data/services.data';

export type ChatbotIntent =
  | 'medical'
  | 'cnam'
  | 'appointment'
  | 'whatsapp'
  | 'phone'
  | 'hours'
  | 'address'
  | 'services'
  | 'unknown';

export interface ChatAction {
  label: string;
  type: 'whatsapp' | 'scroll' | 'phone';
  target?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actions?: ChatAction[];
  timestamp: Date;
}

export interface QuickQuestionItem {
  text: string;
  intent: ChatbotIntent;
}

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.scss',
})
export class Chatbot implements OnInit, AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;

  public labData = LABORATORY_DATA;
  public availableServices = LABORATORY_SERVICES_DATA.filter(s => s.active);

  public isOpen = false;
  public userInput = '';
  public messages: ChatMessage[] = [];

  public quickQuestions: QuickQuestionItem[] = [
    { text: 'Quels sont vos horaires ?', intent: 'hours' },
    { text: 'Où se trouve le laboratoire ?', intent: 'address' },
    { text: 'Êtes-vous conventionné CNAM ?', intent: 'cnam' },
    { text: 'Comment prendre rendez-vous ?', intent: 'appointment' },
    { text: 'Quel est votre numéro de téléphone ?', intent: 'phone' },
    { text: 'Puis-je vous contacter sur WhatsApp ?', intent: 'whatsapp' },
    { text: 'Quels services proposez-vous ?', intent: 'services' }
  ];

  ngOnInit(): void {
    this.addWelcomeMessage();
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  public toggleChat(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen && this.messages.length === 0) {
      this.addWelcomeMessage();
    }
  }

  public closeChat(): void {
    this.isOpen = false;
  }

  private addWelcomeMessage(): void {
    this.messages = [
      {
        id: 'msg-welcome',
        sender: 'bot',
        text: 'Bonjour 👋\nBienvenue chez M6LAB.\nJe peux vous aider concernant nos horaires, notre localisation, nos services ou la prise de rendez-vous.',
        timestamp: new Date()
      }
    ];
  }

  public onSendMessage(): void {
    const text = this.userInput.trim();
    if (!text) return;

    // Push User Message
    this.messages.push({
      id: 'msg-user-' + Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date()
    });

    this.userInput = '';

    // Direct Intent Processing (0 artificial delay)
    const intent = this.detectIntent(text);
    this.respondToIntent(intent);
  }

  public handleQuickQuestion(question: QuickQuestionItem): void {
    // Push User Selected Question
    this.messages.push({
      id: 'msg-user-' + Date.now(),
      sender: 'user',
      text: question.text,
      timestamp: new Date()
    });

    // Direct Deterministic Response (0 artificial delay)
    this.respondToIntent(question.intent);
  }

  private detectIntent(input: string): ChatbotIntent {
    const lower = input.toLowerCase().trim();

    // 1. Medical Safety Check
    const medicalKeywords = [
      'interpréter', 'interpreter', 'résultat', 'resultat', 'malade', 'diagnostic',
      'traitement', 'médicament', 'medicament', 'symptôme', 'symptome', 'douleur',
      'maladie', 'docteur', 'ordonnance', 'posologie'
    ];
    if (medicalKeywords.some(kw => lower.includes(kw))) {
      return 'medical';
    }

    // 2. CNAM Check (Strict before address!)
    const cnamKeywords = ['cnam', 'convention', 'conventionne', 'conventionné', 'prise en charge', 'assurance'];
    if (cnamKeywords.some(kw => lower.includes(kw))) {
      return 'cnam';
    }

    // 3. Appointment Check
    const rdvKeywords = ['rendez-vous', 'rdv', 'réservation', 'reserver', 'demande', 'prendre rdv'];
    if (rdvKeywords.some(kw => lower.includes(kw))) {
      return 'appointment';
    }

    // 4. WhatsApp Check
    const waKeywords = ['whatsapp', 'discuter', 'chat'];
    if (waKeywords.some(kw => lower.includes(kw))) {
      return 'whatsapp';
    }

    // 5. Phone Check
    const phoneKeywords = ['téléphone', 'telephone', 'numéro', 'numero', 'appeler', 'contact', 'tel'];
    if (phoneKeywords.some(kw => lower.includes(kw))) {
      return 'phone';
    }

    // 6. Hours Check
    const hoursKeywords = ['horaire', 'horaires', 'heure', 'heures', 'ouvert', 'ouverture', 'fermé', 'ferme'];
    if (hoursKeywords.some(kw => lower.includes(kw))) {
      return 'hours';
    }

    // 7. Address Check (Specific terms, no isolated substring matching)
    const addressKeywords = ['adresse', 'localisation', 'où se trouve', 'ou se trouve', 'où êtes-vous', 'ou etes vous', 'emplacement', 'situer', 'lieu'];
    if (addressKeywords.some(kw => lower.includes(kw))) {
      return 'address';
    }

    // 8. Services Check
    const serviceKeywords = ['service', 'services', 'analyse', 'analyses', 'bilan', 'bilans', 'examen', 'examens'];
    if (serviceKeywords.some(kw => lower.includes(kw))) {
      return 'services';
    }

    return 'unknown';
  }

  private respondToIntent(intent: ChatbotIntent): void {
    switch (intent) {
      case 'medical':
        this.pushBotMessage(
          "Pour toute question concernant l'interprétation de vos résultats ou votre état de santé, veuillez consulter votre médecin ou contacter directement le laboratoire.",
          [{ label: 'Appeler le laboratoire', type: 'phone', target: 'tel:+21655363223' }]
        );
        break;

      case 'cnam':
        this.pushBotMessage(
          `Oui, ${this.labData.shortName} est ${this.labData.biologist.cnamConvention}.`
        );
        break;

      case 'appointment':
        this.pushBotMessage(
          "Vous pouvez prendre rendez-vous directement depuis la section « Prendre rendez-vous » du site.",
          [{ label: 'Prendre rendez-vous', type: 'scroll', target: 'appointment' }]
        );
        break;

      case 'whatsapp':
        this.pushBotMessage(
          `Vous pouvez contacter M6LAB sur WhatsApp au :\n${this.labData.contact.phoneMobileWhatsApp}`,
          [{ label: 'Contacter sur WhatsApp', type: 'whatsapp', target: this.labData.socialLinks.whatsapp }]
        );
        break;

      case 'phone':
        this.pushBotMessage(
          `Vous pouvez contacter M6LAB au :\n55 363 223`,
          [{ label: 'Appeler', type: 'phone', target: 'tel:+21655363223' }]
        );
        break;

      case 'hours':
        this.pushBotMessage(
          "Nous sommes ouverts :\n• Lundi à vendredi : 07:00 – 19:00\n• Samedi : 07:00 – 15:00\n• Dimanche : fermé."
        );
        break;

      case 'address':
        this.pushBotMessage(
          `Le laboratoire M6LAB est situé à :\n${this.labData.contact.address}, ${this.labData.contact.buildingDetails},\n${this.labData.contact.city} ${this.labData.contact.postalCode}, ${this.labData.contact.country}.`
        );
        break;

      case 'services':
        const list = this.availableServices.map(s => `• ${s.title}`).join('\n');
        this.pushBotMessage(`Voici les principaux services proposés par M6LAB :\n${list}`);
        break;

      case 'unknown':
      default:
        this.pushBotMessage(
          `Je n'ai pas encore la réponse à cette question.\nVous pouvez contacter directement M6LAB au 55 363 223 ou utiliser WhatsApp.`,
          [{ label: 'Contacter sur WhatsApp', type: 'whatsapp', target: this.labData.socialLinks.whatsapp }]
        );
        break;
    }
  }

  private pushBotMessage(text: string, actions?: ChatAction[]): void {
    this.messages.push({
      id: 'msg-bot-' + Date.now() + '-' + Math.random().toString(36).substring(2, 5),
      sender: 'bot',
      text: text,
      actions: actions,
      timestamp: new Date()
    });
    this.scrollToBottom();
  }

  public handleAction(action: ChatAction): void {
    if (action.type === 'whatsapp' && action.target) {
      window.open(action.target, '_blank');
    } else if (action.type === 'phone' && action.target) {
      window.location.href = action.target;
    } else if (action.type === 'scroll' && action.target) {
      this.scrollToSection(action.target);
    }
  }

  public scrollToSection(sectionId: string): void {
    this.closeChat();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      try {
        if (this.scrollContainer) {
          this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
        }
      } catch (err) {}
    }, 50);
  }
}
