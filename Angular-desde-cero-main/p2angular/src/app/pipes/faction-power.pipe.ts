import { Pipe, PipeTransform } from '@angular/core';
import { Fighter } from '../models/fighter.model';

@Pipe({
  name: 'factionPower',
  standalone: true
})
export class FactionPowerPipe implements PipeTransform {

  transform(fighter: Fighter): string {
    const faction = fighter.faction === 'dragon' ? '🐉 Dragón' : '🤖 Robot';

    return `${faction} | Fuerza: ${fighter.attackPower}`;
  }

}
