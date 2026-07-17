import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contact, ContactFormData } from '../interfaces/contact';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private apiUrl = 'http://localhost:5000/api/contacts';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('userToken');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  getContacts(search?: string): Observable<Contact[]> {
    let params = new HttpParams();
    if (search?.trim()) {
      params = params.set('search', search.trim());
    }
    return this.http.get<Contact[]>(this.apiUrl, {
      headers: this.getAuthHeaders(),
      params,
    });
  }

  getContact(id: string): Observable<Contact> {
    return this.http.get<Contact>(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() });
  }

  createContact(data: ContactFormData): Observable<Contact> {
    return this.http.post<Contact>(this.apiUrl, data, { headers: this.getAuthHeaders() });
  }

  updateContact(id: string, data: ContactFormData): Observable<Contact> {
    return this.http.put<Contact>(`${this.apiUrl}/${id}`, data, { headers: this.getAuthHeaders() });
  }

  deleteContact(id: string): Observable<{ id: string; message: string }> {
    return this.http.delete<{ id: string; message: string }>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }
}
