import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrls: ['./suggestion-details.component.css']
})
export class SuggestionDetailsComponent implements OnInit {

  id!: number;

  suggestions = [
    { id: 1, title: 'Team building', description: 'Description 1' },
    { id: 2, title: 'Reservation', description: 'Description 2' },
    { id: 3, title: 'Rewards', description: 'Description 3' }
  ];

  suggestion: any;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.suggestion = this.suggestions.find(s => s.id === this.id);
  }

}
