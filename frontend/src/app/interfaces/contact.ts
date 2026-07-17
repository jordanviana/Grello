export type PhoneLabel = 'celular' | 'residencial' | 'comercial' | 'outro';

export interface PhoneNumber {
  _id?: string;
  label: PhoneLabel;
  number: string;
}

export interface Contact {
  _id: string;
  name: string;
  email?: string;
  phoneNumbers: PhoneNumber[];
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phoneNumbers: PhoneNumber[];
  notes: string;
}

export const PHONE_LABELS: { value: PhoneLabel; label: string }[] = [
  { value: 'celular', label: 'Celular' },
  { value: 'residencial', label: 'Residencial' },
  { value: 'comercial', label: 'Comercial' },
  { value: 'outro', label: 'Outro' },
];

export function createEmptyPhoneNumber(): PhoneNumber {
  return { label: 'celular', number: '' };
}

export function createEmptyContactForm(): ContactFormData {
  return {
    name: '',
    email: '',
    phoneNumbers: [createEmptyPhoneNumber()],
    notes: '',
  };
}
