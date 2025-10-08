import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { DogDataService } from '../mascota.service';
import { Dog } from '../mascota.interface';
import { TarjetaMascotaComponent} from '../tarjeta-mascota/tarjeta-mascota.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule, TarjetaMascotaComponent],
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent implements OnInit {
  currentUser: string = '';
  dogs: Dog[] = [];
  selectedDog: Dog | null = null;

  constructor(
    private authService: AuthService,
    private dogDataService: DogDataService
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.dogs = this.dogDataService.getDogs();
    this.selectedDog = this.dogs[0]; // Seleccionar el primero por defecto
  }

  onDogSelected(dog: Dog): void {
    this.selectedDog = dog;
  }

  logout(): void {
    this.authService.logout();
  }
}