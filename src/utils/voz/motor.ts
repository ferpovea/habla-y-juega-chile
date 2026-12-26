export interface Frase {
  texto: string;
  rate: number;
  pitch: number;
}

export interface MotorVoz {
  disponible(): boolean;
  // Llama a `terminar` al acabar la frase: true si se dijo completa, false si hubo un error.
  hablar(frase: Frase, alEmpezar: () => void, terminar: (bien: boolean) => void): void;
  cancelar(): void;
}
