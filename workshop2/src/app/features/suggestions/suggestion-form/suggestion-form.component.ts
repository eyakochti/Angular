import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Suggestion } from '../../../models/suggestion';
import { Router } from '@angular/router';
import { SuggestionService } from '../suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent implements OnInit {

  suggestionForm!: FormGroup;

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  suggestions: Suggestion[] = [];

  /*constructor(private fb: FormBuilder) {}*/
  constructor(
  private fb: FormBuilder,
  private suggestionService: SuggestionService,
  private router: Router
) {}

  ngOnInit(): void {

    this.suggestionForm = this.fb.group({

      title: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.pattern('^[A-Z][a-zA-Z]*$')
        ]
      ],

      description: [
        '',
        [
          Validators.required,
          Validators.minLength(30)
        ]
      ],

      category: ['', Validators.required],

      date: [{ value: new Date(), disabled: true }],

      status: [{ value: 'en attente', disabled: true }]

    });

  }

  onSubmit() {

  if (this.suggestionForm.valid) {

    const newSuggestion: Suggestion = {
      id: 0,
      title: this.title?.value,
      description: this.description?.value,
      category: this.category?.value,
      date: new Date(),
      status: 'en attente',
      nbLikes: 0
    };

    this.suggestionService.addSuggestion(newSuggestion);

    alert("Suggestion ajoutée avec succès");

    // redicrection
    this.router.navigate(['/suggestions']);
  }
}

  // geters pr faciliter le html

  get title() {
    return this.suggestionForm.get('title');
  }

  get description() {
    return this.suggestionForm.get('description');
  }

  get category() {
    return this.suggestionForm.get('category');
  }

}