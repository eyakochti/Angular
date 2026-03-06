import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Suggestion } from '../../../models/suggestion';
import { Router, ActivatedRoute } from '@angular/router';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent implements OnInit {

  suggestionForm!: FormGroup;

  id!: number;

  suggestion!: Suggestion;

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

  constructor(
    private fb: FormBuilder,
    private suggestionService: SuggestionService,
    private router: Router,
    private actR: ActivatedRoute
  ) {}

  ngOnInit(): void {

    this.suggestionForm = this.fb.group({

      title: ['', [Validators.required, Validators.minLength(5)]],

      description: ['', [Validators.required, Validators.minLength(30)]],

      category: ['', Validators.required],

      date: [{ value: new Date(), disabled: true }],

      status: [{ value: 'en attente', disabled: true }]

    });

    this.id = this.actR.snapshot.params['id'];

    if(this.id){

      this.suggestionService.getSuggestionById(this.id).subscribe(data => {

        this.suggestion = data;

        this.suggestionForm.patchValue(this.suggestion);

      });

    }

  }

  onSubmit(){

    if(this.suggestionForm.valid){

      const suggestion: Suggestion = {

        id: this.id ? this.id : 0,

        title: this.suggestionForm.value.title,

        description: this.suggestionForm.value.description,

        category: this.suggestionForm.value.category,

        date: new Date(),

        status: 'en attente',

        nbLikes: 0

      };

      if(this.id){

        this.suggestionService.updateSuggestion(suggestion).subscribe(() => {

          this.router.navigate(['/suggestions']);

        });

      }

      else{

        this.suggestionService.addSuggestion(suggestion).subscribe(() => {

          this.router.navigate(['/suggestions']);

        });

      }

    }

  }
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