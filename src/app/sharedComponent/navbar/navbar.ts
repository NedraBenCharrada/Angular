import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  links = [
    { label: 'Accueil', path: '/home' },
    { label: 'Profil', path: '/profil' },
    { label: 'Conférences', path: '/list' },
    { label: 'Amis', path: '/amis' },
    { label: 'Notifications', path: '/notifications' },
    { label: 'Organizers', path: '/organizers' },

  ];
}