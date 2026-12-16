import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Fighter } from '../../models/fighter.model';
import { FactionPowerPipe } from '../../pipes/faction-power.pipe';

@Component({
  selector: 'app-fighter-card',
  standalone: true,
  imports: [CommonModule, FactionPowerPipe],
  templateUrl: './fighterCard.component.html'
})
export class FighterCardComponent {

  @Input({ required: true }) fighter!: Fighter;

  @Output() atacar = new EventEmitter<number>();
  @Output() curar = new EventEmitter<number>();
  @Output() retirar = new EventEmitter<number>();

  ataque(): void {
    this.atacar.emit(this.fighter.id);
  }

  curacion(): void {
    this.curar.emit(this.fighter.id);
  }

  retirada(): void {
    this.retirar.emit(this.fighter.id);
  }
}
