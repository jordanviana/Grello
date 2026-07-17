import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { ContactService } from '../../services/contact-service';
import { AuthService } from '../../services/auth-service';
import {
  Contact,
  ContactFormData,
  PHONE_LABELS,
  PhoneNumber,
  createEmptyContactForm,
  createEmptyPhoneNumber,
} from '../../interfaces/contact';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, FormsModule, NgbModule, RouterLink],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css'
})
export class Contacts implements OnInit {
  contacts: Contact[] = [];
  filteredContacts: Contact[] = [];
  loading = true;
  username = '';
  searchTerm = '';
  phoneLabels = PHONE_LABELS;

  showForm = false;
  editingContactId: string | null = null;
  formData: ContactFormData = createEmptyContactForm();
  formError = '';

  constructor(
    private contactService: ContactService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.username = user.username;
    }
    this.loadContacts();
  }

  loadContacts(): void {
    this.loading = true;
    this.contactService.getContacts(this.searchTerm).subscribe({
      next: (data) => {
        this.contacts = data;
        this.filteredContacts = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao buscar contatos:', err);
        this.loading = false;
        if (err.status === 401) {
          this.router.navigate(['/login']);
        }
      }
    });
  }

  onSearchChange(): void {
    this.loadContacts();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.loadContacts();
  }

  openCreateForm(): void {
    this.editingContactId = null;
    this.formData = createEmptyContactForm();
    this.formError = '';
    this.showForm = true;
  }

  openEditForm(contact: Contact): void {
    this.editingContactId = contact._id;
    this.formData = {
      name: contact.name,
      email: contact.email || '',
      notes: contact.notes || '',
      phoneNumbers: contact.phoneNumbers.map((phone) => ({
        _id: phone._id,
        label: phone.label,
        number: phone.number,
      })),
    };
    this.formError = '';
    this.showForm = true;
  }

  cancelForm(): void {
    this.showForm = false;
    this.editingContactId = null;
    this.formError = '';
    this.formData = createEmptyContactForm();
  }

  addPhoneNumber(): void {
    this.formData.phoneNumbers.push(createEmptyPhoneNumber());
  }

  removePhoneNumber(index: number): void {
    if (this.formData.phoneNumbers.length > 1) {
      this.formData.phoneNumbers.splice(index, 1);
    }
  }

  saveContact(): void {
    this.formError = '';

    if (!this.formData.name.trim()) {
      this.formError = 'Informe o nome do contato.';
      return;
    }

    const validNumbers = this.formData.phoneNumbers.filter((phone) => phone.number.trim());
    if (validNumbers.length === 0) {
      this.formError = 'Informe ao menos um número de telefone.';
      return;
    }

    const payload: ContactFormData = {
      name: this.formData.name.trim(),
      email: this.formData.email.trim(),
      notes: this.formData.notes.trim(),
      phoneNumbers: validNumbers.map((phone) => ({
        label: phone.label,
        number: phone.number.trim(),
      })),
    };

    const request$ = this.editingContactId
      ? this.contactService.updateContact(this.editingContactId, payload)
      : this.contactService.createContact(payload);

    request$.subscribe({
      next: (savedContact) => {
        if (this.editingContactId) {
          this.contacts = this.contacts.map((contact) =>
            contact._id === savedContact._id ? savedContact : contact
          );
        } else {
          this.contacts.unshift(savedContact);
        }
        this.filteredContacts = [...this.contacts];
        this.cancelForm();
      },
      error: (err) => {
        this.formError = err.error?.message || 'Erro ao salvar contato.';
      }
    });
  }

  deleteContact(id: string): void {
    if (!confirm('Deseja remover este contato da agenda?')) {
      return;
    }

    this.contactService.deleteContact(id).subscribe({
      next: () => {
        this.contacts = this.contacts.filter((contact) => contact._id !== id);
        this.filteredContacts = [...this.contacts];
      },
      error: (err) => console.error('Erro ao deletar contato:', err)
    });
  }

  getLabelText(label: PhoneNumber['label']): string {
    return this.phoneLabels.find((item) => item.value === label)?.label || label;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
