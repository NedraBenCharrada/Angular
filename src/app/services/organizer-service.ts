import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Organizers } from '../models/organizer';

@Injectable({
  providedIn: 'root',
})
export class OrganizerService {
  urlbackend: string = "http://localhost:8081/api/organizers";
  private http = inject(HttpClient)
  getAll() {
    return this.http.get<Organizers[]>(this.urlbackend);
  }
  delete(id: number) {
    return this.http.delete(`${this.urlbackend}/${id}`);
  }
  getById(id: number) {
    return this.http.get<Organizers>(`${this.urlbackend}/${id}`);
  }
  addOrganizer(organizer: Organizers) {
    return this.http.post<Organizers>(this.urlbackend, organizer);
  }
  updateOrganizer(id: number, organizer: Organizers) {
    return this.http.put<Organizers>(`${this.urlbackend}/${id}`, organizer);
  }
}
