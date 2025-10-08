
import { Component } from '@angular/core';
import { ContatoService, Contato } from '../services/contato.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  labelNovoContato: string = 'Novo';
  nome: string = '';
  telefone: string = '';
  constructor(private contatoService: ContatoService) {}

  novoContato(): void {
    console.log('Nome: ' + this.nome);
    console.log('Telefone: ' + this.telefone);
    const novoContato: Contato = { nome: this.nome, telefone: this.telefone };
    this.contatoService.add(novoContato);
    console.log(this.contatoService.findAll());
  }
}
