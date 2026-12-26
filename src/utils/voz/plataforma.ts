// Elige la versión nativa (Android) o la web de la voz y del reconocimiento.
import { Capacitor } from '@capacitor/core';
import { motorNativo } from './motorNativo';
import { motorWeb } from './motorWeb';
import type { MotorVoz } from './motor';
import type { Reconocedor } from './reconocedor';
import { reconocedorNativo } from './reconocedorNativo';
import { reconocedorWeb } from './reconocedorWeb';

const esNativa = Capacitor.isNativePlatform();

export const motorDeVoz: MotorVoz = esNativa ? motorNativo : motorWeb;
export const reconocedor: Reconocedor = esNativa ? reconocedorNativo : reconocedorWeb;
