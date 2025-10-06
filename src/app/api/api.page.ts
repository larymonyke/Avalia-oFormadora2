import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-api',
  templateUrl: './api.page.html',
  styleUrls: ['./api.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ApiPage {
  cep: string = '';
  resultado: any = null;

  constructor(private http: HttpClient) {}

  buscarCep() {
    if (!this.cep) return;

    this.http.get(`https://viacep.com.br/ws/${this.cep}/json`)
      .subscribe({
        next: (dados: any) => {
          this.resultado = dados;
        },
        error: (err) => {
          console.error('Erro ao buscar CEP:', err);
        }
      });
  }
}

