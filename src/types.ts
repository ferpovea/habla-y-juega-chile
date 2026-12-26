export type CategoriaId = 'vocales_consonantes' | 'r_suave' | 'r_fuerte' | 'r_traba' | 'chile';

// suave: un golpe entre vocales; traba: tr, br, fr...; final: al final de sílaba (bar-co)
export type TipoR = 'suave' | 'fuerte' | 'traba' | 'final' | 'no';

export interface Palabra {
  id: string;
  palabra: string;
  categoria: CategoriaId;
  categoriaNombre: string;
  fonemaDestacado: string;
  tipoR: TipoR;
  apoyoVisual: string; // Emoji de alta representación
  textoPronunciacion: string;
  silabas: string[];
  silabasVoz?: string[];
  descripcionChilena?: string;
  oracion?: string;
}

export type EtapaRetoR = 'praxias' | 'r_suave' | 'r_fuerte';

export interface Praxia {
  id: string;
  titulo: string;
  subtitulo: string;
  icono: string;
  instruccion: string;
  instruccionVoz: string;
  tipoAnimacion: 'conejito' | 'caballito' | 'motor' | 'dientes' | 'bailarina' | 'globo';
  sonidoOnomatopeya?: string;
  colorFondo: string;
}

export type SeccionApp = 'aprende' | 'vocales' | 'silabario' | 'reto_r' | 'repite' | 'recompensas';
