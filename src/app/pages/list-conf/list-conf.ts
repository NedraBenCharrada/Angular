import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-list-conf',
  imports: [DatePipe, UpperCasePipe, NgClass, RouterLink],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf implements OnInit {
  // given by the parent (Home) or loaded from the service (/list page)
  @Input() conferences?: Conference[];
  @Output() book = new EventEmitter<Conference>();

  constructor(private conferenceService: ConferenceService) { }

  ngOnInit(): void {
    if (!this.conferences) {
      this.conferences = this.conferenceService.getConferences();
    }
  }

  btnClass(conf: Conference): string {
    if (conf.availablePlaces === 0) return 'btn-red';
    if (conf.availablePlaces < 10) return 'btn-orange';
    return 'btn-green';
  }

  onBook(event: MouseEvent, conf: Conference): void {
    event.stopPropagation(); // do not open the detail page when clicking the button
    if (this.book.observed) {
      this.book.emit(conf); // Home handles the booking
    } else {
      this.conferenceService.participate(conf); // /list page: the service handles it
    }
  }
}