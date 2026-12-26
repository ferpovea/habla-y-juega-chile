export interface Frase {
  texto: string;
  rate: number;
  pitch: number;
  // Grabación que reemplaza a la voz, si existe
  audio?: string;
}

export interface MotorVoz {
  disponible(): boolean;
  // Llama a `terminar` al acabar la frase: true si se dijo completa, false si hubo un error.
  hablar(frase: Frase, alEmpezar: () => void, terminar: (bien: boolean) => void): void;
  cancelar(): void;
  // Falso si no hay ninguna voz en español en el equipo.
  comprobar?(): Promise<boolean>;
  instalarVoz?(): Promise<void>;
}
