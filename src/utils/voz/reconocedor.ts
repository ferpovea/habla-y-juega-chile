export type ErrorEscucha = 'permiso' | 'red' | 'silencio' | 'idioma' | 'no_disponible' | 'cancelado' | 'otro';

export class FalloEscucha extends Error {
  constructor(public readonly tipo: ErrorEscucha) {
    super(tipo);
  }
}

export interface Reconocedor {
  disponible(): Promise<boolean>;
  // Devuelve las alternativas de la más a la menos probable, o lanza FalloEscucha.
  escuchar(idioma: string): Promise<string[]>;
  cancelar(): void;
}
