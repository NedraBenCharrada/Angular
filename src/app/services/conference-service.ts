import { Injectable } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  list: Conference[] = [
    new Conference(
      1,
      'Angular 21',
      'Découvrez les nouveautés d’Angular : signals, nouveau control flow et plus.',
      new Date('2026-12-15'),
      'Tunis, Palais des Congrès',
      100,
      92,
      'https://picsum.photos/seed/angular/600/300'
    ),
    new Conference(
      2,
      'TypeScript avancé',
      'Génériques, types utilitaires et bonnes pratiques TypeScript.',
      new Date('2026-12-20'),
      'Sfax, Technopole',
      60,
      20,
      'https://picsum.photos/seed/typescript/600/300'
    ),
    new Conference(
      3,
      'DevOps & Cloud',
      'CI/CD, Docker et déploiement sur le cloud.',
      new Date('2026-12-28'),
      'Sousse, Centre Culturel',
      50,
      50,
      'https://picsum.photos/seed/devops/600/300'
    ),
  ];

  getConferences(): Conference[] {
    return this.list;
  }

  participate(conf: Conference): void {
    // availablePlaces is a getter, so only nbrReservation changes
    if (conf.availablePlaces > 0) {
      conf.nbrReservation++;
    }
  }
}