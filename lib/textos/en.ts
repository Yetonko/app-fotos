// Fondly texts in English (US).
//
// Same shape as es.ts: TypeScript flags any missing or mismatched key.
// Tone: warm, simple, reassuring — written for non-technical users, not
// translated word for word. Functions are texts that carry data inside.
import { formatearNumero } from '../idioma';
import type { Textos } from '../i18n';

export const en: Textos = {
  comun: {
    intentaloMasTarde: 'Please try again later.',
    movil: 'phone',
    // "1 photo" / "1,234 photos"
    fotos: (n: number) => `${formatearNumero(n)} ${n === 1 ? 'photo' : 'photos'}`,
    intentaloDeNuevo: 'Please try again.',
    cancelar: 'Cancel',
    ahoraNo: 'Not now',
    publicar: 'Post',
    borrar: 'Delete',
    descartar: 'Skip',
    volver: 'Back',
    volverAMisFotos: 'Back to my photos',
    listo: 'All done!',
    errorCompartir: "We couldn't open the sharing options.",
    sinEtiquetar: 'Untitled',
    revisado: '  ·  Reviewed ✓',
    elegirMejorFoto: 'Pick the best photo ✨',
    recuperacionIos:
      'Changed your mind? You can get them back from "Recently Deleted" for 30 days.',
    recuperacionAndroid: 'Changed your mind? You can get them back from Recently Deleted.',
    borrarTodo: {
      titulo: 'Delete all photos',
      mensaje: (n: number, recuperacion: string) =>
        `${n === 1 ? 'The only photo' : `All ${n} photos`} from this moment will be deleted, without keeping any. ${recuperacion}`,
      boton: 'Delete all',
      nadaBorradoTitulo: 'Nothing was deleted',
      nadaBorradoTexto: 'Your photos are still in your camera roll. Nothing has changed.',
      errorTitulo: 'Nothing was deleted',
      errorTexto: 'Your photos are still in your camera roll. If you meant to delete them, please try again.',
    },
  },

  home: {
    titulo: 'Home',
    insigniaPrivacidad: (dispositivo: string) => `🔒 100% on your ${dispositivo}`,
    espacioLibre: (espacio: string, critico: boolean) =>
      `${critico ? 'Only ' : ''}${espacio} left`,
    elegidasHoy: (n: number) => `${n} ${n === 1 ? 'pick' : 'picks'} today ✨`,
    tituloTarjeta: (fecha: string, n: number) => `${fecha} · ${n} photos`,
    volverAElegir: 'Pick again',
    revisarYLimpiar: 'Review and tidy up ✨',
    explorarTitulo: 'Go through older photos',
    explorarSubtitulo: 'Pick your best moments from other times',
    vacioTitulo: 'No new bursts yet',
    vacioTexto:
      "When you take several photos of the same moment, they'll show up here. In the meantime, you can go through older photos below.",
    sinPermisoTitulo: 'We need to see your photos',
    sinPermisoTexto: (dispositivo: string) =>
      `To find your best moments, Fondly needs to see your photos. They stay on your ${dispositivo} — nothing is uploaded anywhere.\n\nOpen Settings and let Fondly see your photos. When you come back, we'll get started on our own.`,
    abrirAjustes: 'Open Settings',
    frasesEscaneo: [
      'Looking through your photos with care…',
      'Grouping what belongs together…',
      'Finding your best moments…',
      'Almost there…',
    ],
  },

  momento: {
    titulo: 'Now',
    subtitulo: 'Pick your photos from a little while ago and share them',
    ventana5min: 'Last 5 min',
    ventana1h: 'Last hour',
    ventanaHoy: 'Today',
    vacio: 'No photos in this time range. Try a wider window.',
    publicar: 'Pick',
    quitar: 'Remove',
    descartar: 'Skip',
    preparando: 'Getting ready...',
    publicarN: (n: number) => `Post ${n} ${n === 1 ? 'photo' : 'photos'}`,
    listasTitulo: 'Your photos are ready!',
    listasTexto: (n: number) =>
      `We've saved your ${n} photos together in your Fondly album. Open it from Instagram to post them as a carousel.`,
    entendido: 'Got it',
    borrarDescartadasTitulo: 'Delete the ones you skipped?',
    borrarDescartadasTexto: (n: number) =>
      `You skipped ${n} ${n === 1 ? 'photo' : 'photos'}. Want to delete ${n === 1 ? 'it' : 'them'} from your camera roll to free up space? You can get ${n === 1 ? 'it' : 'them'} back from Photos for 30 days.`,
    noDejarlas: 'No, keep them',
    borrar: 'Delete',
  },

  periodo: {
    tituloPorDefecto: 'Period',
    vacio: "We didn't find any near-identical photos in this period.",
    tituloTarjeta: (numero: number, n: number) => `Moment ${numero} · ${n} near-identical photos`,
    tituloConNombre: (nombre: string, n: number) => `${nombre} · ${n} photos`,
    ponleNombre: 'Give it a name',
    cambiarNombre: 'Rename',
    borrarMomento: (n: number) => `Delete all ${n} photos from this moment`,
    frasesEscaneo: [
      'Looking through your photos with care…',
      'Grouping what belongs together…',
      'Reliving this time…',
      'Almost there…',
    ],
  },

  paywall: {
    titulo: 'What a month!',
    tituloVoluntario: 'Fondly Pro',
    subtituloVoluntario: 'Pick without limits, or add more picks whenever you like',
    subtitulo: (selecciones: number, mbLiberados: number) =>
      `You've picked your ${selecciones} best photos` +
      (mbLiberados > 0 ? ` and freed up ${mbLiberados} MB` : ''),
    ciclo: (dias: number) =>
      `Your free picks renew in ${dias} day${dias !== 1 ? 's' : ''}`,
    popular: 'Popular',
    ilimitadoTitulo: 'Unlimited',
    precioMensual: (precio: string) => `${precio}/month`,
    ilimitadoDescripcion: 'Pick without limits, every month',
    suscribirme: 'Subscribe',
    packTitulo: 'Pack of 50',
    packDescripcion: '50 extra picks that never expire',
    comprarPack: 'Buy pack',
    restaurar: 'Restore purchases',
    terminos: 'Terms',
    privacidad: 'Privacy',
    volverInicio: 'Back to Home',
    ahoraNo: 'Not now',
    noDisponible: 'Not available',
    errorCargaSuscripcion:
      "We couldn't load the subscription. Please try again in a few minutes.",
    errorCargaPack: "We couldn't load the pack. Please try again in a few minutes.",
    compraFallida: "The purchase couldn't be completed",
    listo: 'All done!',
    packAnadido: '50 picks have been added to your account.',
    restauradasTitulo: 'Purchases restored',
    restauradasTexto: 'Your subscription is active.',
    nadaRestaurarTitulo: 'Nothing to restore',
    nadaRestaurarTexto: "We didn't find any previous purchases on this Apple Account.",
    restaurarFallido: "Couldn't restore",
  },

  albumes: {
    titulo: 'Picks',
    vacio:
      'Your picked photos will be saved here, month by month. Start by picking your first moment on Home.',
    fotosElegidas: (n: number) => `${n} ${n === 1 ? 'photo picked' : 'photos picked'}`,
    accesoPro: '✨ Fondly Pro',
  },

  pestanas: {
    home: 'Home',
    momento: 'Now',
    periodos: 'Throwbacks',
    albumes: 'Picks',
  },

  bienvenida: {
    atras: 'Back',
    siguiente: 'Next',
    empezar: 'Get started',
    paso1Titulo: 'Find your best photo\nand share it',
    paso1Texto:
      'We group similar photos from the same moment. You pick your favorite and share it right away — no fuss. And you free up space for the next one.',
    paso2Titulo: 'One photo at a time',
    paso2Texto:
      "We go moment by moment, no rush. We never delete anything you haven't decided to: you're in control.",
    paso3Titulo: 'Your photos are yours alone',
    paso3Texto: (dispositivo: string) =>
      `Everything happens right here, on your ${dispositivo}. No photo ever leaves it: no servers, no cloud copies, no one else looking.`,
  },

  album: {
    tituloPorDefecto: 'Album',
  },

  etiqueta: {
    titulo: 'Give this moment a name',
    explicacion: "You'll recognize it at a glance when you come back.",
    ejemplo: 'e.g. Aspen ski trip',
    guardar: 'Save',
    quitar: 'Remove name',
  },

  visor: {
    cerrar: '✕ Close',
  },

  seleccion: {
    cargando: 'One moment...',
    cualPrefieres: 'Which one do you like better?',
    pista: 'Pick the one that best captures the moment.',
    pistaGrupo: (n: number) => `Pick your favorite of these ${n}. Don't worry, nothing gets deleted here.`,
    pistaGestos: 'Double-tap to pick · tap once to zoom',
    vs: 'vs',
    noEncontrado: "We couldn't find this moment",
    noEncontradoTexto: 'The app may have restarted. Go back to the list and open it again.',
    laElegida: "This is the one! ✨",
    guardadaEnAlbum: "✓ It's in your Fondly album",
    compartir: 'Share or post',
    seguirConOtras: (n: number) =>
      n === 1 ? 'Next: what to do with the other one' : `Next: what to do with the other ${n}`,
    masOpciones: 'More options',
    darBrillo: 'Add a touch of brightness ✨',
    mejorando: 'Improving light and contrast...',
    versionMejorada: 'Enhanced version',
    guardarEnCarrete: 'Save to camera roll',
    errorMejorar: "We couldn't enhance this photo.",
    pruebaDeNuevo: 'Try again.',
    guardadaTitulo: 'Saved!',
    guardadaTexto: 'The new version is now in your camera roll.',
    errorGuardarMejora: "We couldn't save the enhanced version.",
    ningunaBorrarTambien: 'Delete them all, including my pick',
    otrasTitulo: (n: number) => (n === 1 ? 'And the other photo?' : `And the other ${n}?`),
    otrasSubtitulo:
      'Tap any you want to keep too. The rest will go to "Recently Deleted".',
    calculandoEspacio: "Working out how much space you'll free up...",
    vasALiberar: (tamano: string) => `You'll free up ${tamano}`,
    sinEspacioALiberar: "You're keeping them all",
    pistaLupa: 'Tap the magnifier to see them full size, and swipe to go from one to the next',
    borrosa: 'Blurry',
    eliminando: 'Deleting...',
    borrarN: (n: number) => `Delete ${n} ${n === 1 ? 'photo' : 'photos'}`,
    quedarmelasTodas: 'Keep them all',
    volverAMiFoto: 'Back to my photo',
    borrarFotosTitulo: 'Delete photos',
    borrarFotosTexto: (n: number, recuperacion: string) =>
      `${n} ${n === 1 ? 'photo' : 'photos'} from this moment will be deleted. ${recuperacion}`,
    borrarTodoTexto: (n: number, recuperacion: string) =>
      `${n} ${n === 1 ? 'photo' : 'photos'} from this moment will be deleted, including the one you picked. ${recuperacion}`,
    hasLiberado: (tamano: string) => `You've freed up ${tamano} of space.`,
    borradasNoElegidas: "The photos you didn't pick have been deleted.",
    borradasTodas: 'All photos from this moment have been deleted.',
  },

  periodos: {
    titulo: 'Throwbacks',
    subtitulo: 'Free up space by going through your older photos',
    cargando: 'Going through your camera roll by period...',
    vacio: "We haven't found any photos in your camera roll yet.",
    hasLiberado: (tamano: string) => `You've freed up ${tamano} with Fondly`,
    conteoConTamano: (fotos: string, tamano: string) => `${fotos} · about ${tamano}`,
    avisoMuchasFotos: "That's quite a few photos — this may take a little longer",
    errorPermisos: (dispositivo: string) =>
      `We couldn't access your photos. Check the permissions in your ${dispositivo}'s Settings.`,
    errorCarga: "We couldn't go through your periods. Please try again.",
  },
};
