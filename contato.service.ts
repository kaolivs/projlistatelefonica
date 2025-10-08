
import { Injectable } from '@angular/core';

export interface Contato {
  id?: number;
  nome: string;
  telefone: string;
}

@Injectable({ providedIn: 'root' })
export class ContatoService {
  private listaContatos: Contato[] = [];
  private id: number = 0;

  add(contato: Contato): void {
    contato.id = this.proximoId();
    this.listaContatos.push(contato);
  }

  findAll(): Contato[] {
    return this.listaContatos;
  }

  private proximoId(): number {
    return this.id++;
  }
}
