import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-detail-conference',
  imports: [RouterLink, DatePipe],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {
  conference?: Conference;

  constructor(
    private conferenceService: ConferenceService,
    private currentActivatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.conference = this.conferenceService.list.find(
      (conference) =>
        conference.id === +this.currentActivatedRoute.snapshot.params['id']
    );
  }
}