import { Injectable } from '@angular/core';
import { Dog } from './mascota.interface';

@Injectable({
  providedIn: 'root'
})
export class DogDataService {
  private dogs: Dog[] = [
    {
      id: 1,
      name: 'Labrador',
      image: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=300',
      lifeSpan: '10-12 años',
      description: 'Los Labradores son perros amigables, extrovertidos y activos.'
    },
    {
      id: 2,
      name: 'Golden Retriever',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300',
      lifeSpan: '10-12 años',
      description: 'Perros inteligentes, amigables y devotos.'
    },
    {
      id: 3,
      name: 'Bulldog',
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300',
      lifeSpan: '8-10 años',
      description: 'Perros tranquilos, valientes y amigables.'
    }
  ];

  getDogs(): Dog[] {
    return this.dogs;
  }

  getDogById(id: number): Dog | undefined {
    return this.dogs.find(dog => dog.id === id);
  }
}