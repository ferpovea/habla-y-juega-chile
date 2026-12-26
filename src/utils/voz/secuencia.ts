// Reproducción cancelable. Cada reproducción abre una sesión nueva; los eventos y
// temporizadores de sesiones anteriores no hacen nada.
import type { Frase, MotorVoz } from './motor';
import { motorDeVoz } from './plataforma';

export type Motivo = 'fin' | 'error' | 'cancelado';

export interface Parte extends Frase {
  pausaDespues?: number;
}

export interface OpcionesSecuencia {
  onStart?: () => void;
  // Solo si todo se dijo bien: sirve para encadenar.
  onEnd?: () => void;
  // Una vez en todos los casos: sirve para apagar botones activos.
  onSettled?: (motivo: Motivo) => void;
}

interface Sesion {
  opciones: OpcionesSecuencia;
  esperando: Array<(motivo: Motivo) => void>;
  temporizadores: Set<ReturnType<typeof setTimeout>>;
  saltarFrase: (() => void) | null;
}

// Lo que tarda en "pasar" una frase cuando no hay voz o está silenciada.
const PAUSA_SIN_VOZ = 700;

let motor: MotorVoz = motorDeVoz;
let actual: Sesion | null = null;
let silenciada = false;

export function usarMotor(nuevo: MotorVoz) {
  motor = nuevo;
}

export async function comprobarVoz(): Promise<boolean> {
  if (!motor.disponible()) return false;
  return motor.comprobar ? motor.comprobar() : true;
}

export function instalarVoz(): (() => Promise<void>) | null {
  return motor.instalarVoz ? motor.instalarVoz.bind(motor) : null;
}

const tiempoMaximo = (frase: Frase) => 4000 + (frase.texto.length * 130) / Math.max(frase.rate, 0.1);

function cerrar(sesion: Sesion, motivo: Motivo) {
  if (actual !== sesion) return;
  actual = null;
  sesion.temporizadores.forEach(clearTimeout);
  sesion.temporizadores.clear();
  sesion.saltarFrase = null;
  if (motivo === 'fin') sesion.opciones.onEnd?.();
  sesion.opciones.onSettled?.(motivo);
  sesion.esperando.forEach(avisar => avisar(motivo));
}

export function detener() {
  const anterior = actual;
  motor.cancelar();
  if (anterior) cerrar(anterior, 'cancelado');
}

export function silenciar(valor: boolean) {
  silenciada = valor;
  if (valor && actual?.saltarFrase) {
    const saltar = actual.saltarFrase;
    motor.cancelar();
    saltar();
  }
}

// Ejecuta `accion` cuando termine lo que se está diciendo; si lo interrumpen, se descarta.
export function alTerminarVoz(accion: () => void) {
  if (!actual) {
    accion();
    return;
  }
  actual.esperando.push(motivo => {
    if (motivo !== 'cancelado') accion();
  });
}

export function reproducir(partes: Parte[], opciones: OpcionesSecuencia = {}) {
  detener();
  const sesion: Sesion = { opciones, esperando: [], temporizadores: new Set(), saltarFrase: null };
  actual = sesion;

  const despues = (accion: () => void, ms: number) => {
    const id = setTimeout(() => {
      sesion.temporizadores.delete(id);
      if (actual === sesion) accion();
    }, ms);
    sesion.temporizadores.add(id);
    return id;
  };

  const decir = (indice: number) => {
    if (indice >= partes.length) {
      cerrar(sesion, 'fin');
      return;
    }
    const parte = partes[indice];
    const seguir = () => {
      const pausa = parte.pausaDespues ?? 0;
      if (pausa > 0 && indice < partes.length - 1) despues(() => decir(indice + 1), pausa);
      else decir(indice + 1);
    };

    if (silenciada || (!motor.disponible() && !parte.audio)) {
      if (indice === 0) opciones.onStart?.();
      sesion.saltarFrase = null;
      despues(seguir, PAUSA_SIN_VOZ);
      return;
    }

    let resuelta = false;
    const resolver = (bien: boolean) => {
      if (resuelta || actual !== sesion) return;
      resuelta = true;
      clearTimeout(limite);
      sesion.saltarFrase = null;
      if (bien) seguir();
      else cerrar(sesion, 'error');
    };
    // Si el motor nunca avisa que terminó, seguimos igual.
    const limite = despues(() => resolver(true), tiempoMaximo(parte));
    sesion.saltarFrase = () => {
      if (resuelta) return;
      resuelta = true;
      clearTimeout(limite);
      sesion.saltarFrase = null;
      despues(seguir, PAUSA_SIN_VOZ);
    };

    try {
      motor.hablar(parte, () => {
        if (indice === 0 && actual === sesion) opciones.onStart?.();
      }, resolver);
    } catch {
      resolver(false);
    }
  };

  decir(0);
}
