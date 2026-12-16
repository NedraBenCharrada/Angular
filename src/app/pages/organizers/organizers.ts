import { Component } from '@angular/core';
import { OrganizerService } from '../../services/organizer-service';
import { Organizers } from '../../models/organizer';

@Component({
  selector: 'app-organizers',
  standalone: true,
  imports: [],
  templateUrl: './organizers.html',
  styleUrl: './organizers.css',
})
export class Organizer {

  listOrganizers: Organizers[] = [];
  constructor(private orgService: OrganizerService) {

  }
  ngOnInit() {
    this.orgService.getAll().subscribe(
      (data: Organizers[]) => {
        this.listOrganizers = data
        console.log(this.listOrganizers);
      });
  }
  deleteOrganizer(organizer: Organizers) {
    this.orgService.delete(organizer.id).subscribe(() => {
      this.listOrganizers.splice(this.listOrganizers.indexOf(organizer), 1);
    });
  }
}
