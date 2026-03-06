import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-suggestion-list',
  templateUrl: './suggestion-list.component.html',
  styleUrls: ['./suggestion-list.component.css']
})
export class SuggestionListComponent implements OnInit {

  suggestions: Suggestion[] = [];
  favorites: Suggestion[] = [];
  searchText: string = '';

  constructor(
    private suggestionService: SuggestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions() {
    this.suggestionService.getSuggestionsList().subscribe(data => {
      this.suggestions = data;
    });
  }

  deleteSuggestion(id: number) {
    this.suggestionService.deleteSuggestion(id).subscribe(() => {
      this.loadSuggestions();
    });
  }

  likeSuggestion(s: Suggestion) {

    s.nbLikes++;

    this.suggestionService.updateLikes(s).subscribe(() => {
      this.loadSuggestions();
    });

  }

  addToFavorites(s: Suggestion) {

    if(!this.favorites.includes(s)){
      this.favorites.push(s);
    }

  }

  get filteredSuggestions(): Suggestion[] {

    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchText.toLowerCase())
    );

  }

}















/*import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-list',
  templateUrl: './suggestion-list.component.html',
  styleUrls: ['./suggestion-list.component.css']
})
export class SuggestionListComponent implements OnInit {

  suggestions: Suggestion[] = [];
  favorites: Suggestion[] = [];
  searchText: string = '';

  constructor(private suggestionService: SuggestionService) {}

  ngOnInit(): void {

    // récupération des suggestions depuis le service
    this.suggestionService.getSuggestionsList().subscribe(data => {
      this.suggestions = data;
    });

  }

  likeSuggestion(s: Suggestion) {
    s.nbLikes++;
  }

  addToFavorites(s: Suggestion) {

    if(!this.favorites.includes(s)){
      this.favorites.push(s);
    }

  }

  get filteredSuggestions(): Suggestion[] {

    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchText.toLowerCase())
    );

  }

}*/






























/*import { Component, OnInit } from '@angular/core';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-list',
  templateUrl: './suggestion-list.component.html',
  styleUrls: ['./suggestion-list.component.css']
})
export class SuggestionListComponent implements OnInit {

  suggestions: Suggestion[] = [];
  favorites: Suggestion[] = [];
  searchText: string = '';

  constructor(private suggestionService: SuggestionService) {}

  ngOnInit(): void {

    // appel du service
    this.suggestions = this.suggestionService.getSuggestionsList();

  }

  likeSuggestion(s: Suggestion) {
    s.nbLikes++;
  }

  addToFavorites(s: Suggestion) {

    if(!this.favorites.includes(s)){
      this.favorites.push(s);
    }

  }

  get filteredSuggestions(): Suggestion[] {

    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      s.category.toLowerCase().includes(this.searchText.toLowerCase())
    );

  }

}*/