import { Injectable } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

  private suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Team building',
      description: 'Organisation d une journée team building pour renforcer la cohésion entre les employés.',
      category: 'Activités et événements',
      date: new Date(),
      status: 'en attente',
      nbLikes: 0
    }
  ];

  getSuggestions(): Suggestion[] {
    return this.suggestions;
  }

  addSuggestion(s: Suggestion) {
    s.id = this.suggestions.length + 1;
    this.suggestions.push(s);
  }

}