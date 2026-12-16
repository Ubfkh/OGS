import {Component, signal, computed} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Fighter } from '../models/fighter.model';
import { FighterCardComponent } from './fighterCard/fighterCard.component';

/**
 * Pantalla del Entregable 02: Arena de Escuadrones (Dragones vs Robots).
 *
 * Punto de partida para el reto práctico evaluable.
 * Aquí el estudiante construirá la arena aplicando:
 * - Writable Signals para la lista de combatientes.
 * - Computed Signals para la fuerza de cada bando.
 * - Control Flow (@for + @empty) para el renderizado del cuadrilátero.
 * - Componente hijo para cada combatiente (@Input / @Output).
 * - Pipe personalizado para el bando o rango.
 */
@Component({
  selector: 'app-challenge',
  standalone: true,
  imports: [CommonModule, FighterCardComponent],
  templateUrl: './challenge.component.html',
  styleUrl: './challenge.component.css',
})
export class ChallengeComponent {
  // Datos semilla de ejemplo listos para ser consumidos en un Signal
  readonly initialFighters: Fighter[] = [
    {
      id: 1,
      name: 'Ignis el Temible',
      faction: 'dragon',
      health: 120,
      maxHealth: 120,
      attackPower: 35,
      status: 'listo',
      victories: 4,
      registeredAt: new Date(),
    },
    {
      id: 2,
      name: 'Mecha-Titan v4',
      faction: 'robot',
      health: 150,
      maxHealth: 150,
      attackPower: 30,
      status: 'listo',
      victories: 6,
      registeredAt: new Date(),
    },
    {
      id: 3,
      name: 'Draco del Abismo',
      faction: 'dragon',
      health: 90,
      maxHealth: 90,
      attackPower: 45,
      status: 'listo',
      victories: 2,
      registeredAt: new Date(),
    },
    {
      id: 4,
      name: 'Cyber-Drone Z',
      faction: 'robot',
      health: 80,
      maxHealth: 80,
      attackPower: 25,
      status: 'listo',
      victories: 1,
      registeredAt: new Date(),
    },
  ];

  readonly fighters = signal<Fighter[]>(this.initialFighters.map(f => ({ ...f })));

  //vida de dragones y robots

  readonly dragonHealth = computed(() =>
    this.fighters()
      .filter(f => f.faction === 'dragon')
      .reduce((sum, f) => sum + f.health, 0)
  );

  readonly robotHealth = computed(() =>
    this.fighters()
      .filter(f => f.faction === 'robot')
      .reduce((sum, f) => sum + f.health, 0)
  );

  readonly allDefeated = computed(() =>
    this.fighters().length > 0 &&
    this.fighters().every(f => f.status === 'derrotado')
  );

  //muestra quién va ganando

  readonly vaGanando = computed(() => {

    if (this.dragonHealth() > this.robotHealth())
      return 'Van ganando los dragones';

    else if (this.dragonHealth() < this.robotHealth())
      return 'Van ganando los robots';

    else
      return 'Van empatados';
  });

  //actualizar la vida tras un ataque

  atacar(id: number): void {
    this.fighters.update(current =>
      current.map(f => {
        if (f.id !== id)
          return f;

        const newHealth = Math.max(0, f.health - 15);

        return {
          ...f,
          health: newHealth,
          status: newHealth === 0 ? 'derrotado' : 'herido',
        };
      })
    );
  }

  //curar

  curar(id: number): void {
    this.fighters.update(current =>
      current.map(f => {
        if (f.id !== id)
          return f;

        const newHealth = Math.min(f.maxHealth, f.health + 10);

        return {
          ...f,
          health: newHealth,
          status: newHealth === f.maxHealth ? 'listo' : 'herido',
        };
      })
    );
  }

  //Retirar

  retirar(id: number): void {
    this.fighters.update(current =>
      current.filter(f => f.id !== id)
    );
  }

  //Reiniciar batalla

  reiniciar(): void {
    this.fighters.set(
      this.initialFighters.map(f => ({ ...f }))
    );
  }
}
