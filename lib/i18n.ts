// Textos de la app según el idioma.
//
// Uso en cualquier pantalla:  import { T } from '@/lib/i18n';
//                             <Text>{T.paywall.titulo}</Text>
//
// El inglés solo se usa si INGLES_ACTIVADO = true en idioma.ts.
import { IDIOMA, Idioma } from './idioma';
import { es } from './textos/es';
import { en } from './textos/en';

export type Textos = typeof es;

const DICCIONARIOS: Record<Idioma, Textos> = {
  es,
  en,
};

export const T: Textos = DICCIONARIOS[IDIOMA];
