# Publicar en Google Play

Preparado el 26-12-2026. Las reglas de Play cambian: revisa cada enlace antes de enviar. La firma, la publicación y las declaraciones las hace el dueño de la cuenta.

## Antes de empezar

| Falta | Quién |
|---|---|
| Probar voz, micrófono y modo avión en un teléfono real (T10, T13, T14, T52) | Dueño |
| Revisión fonoaudiológica (T61), obligatoria antes de publicar para el público | Fonoaudiólogo o fonoaudióloga |
| Nombre y correo de la persona responsable, en la política y en la app | Dueño |
| Publicar [privacidad.md](privacidad.md) como página web con HTTPS, sin inicio de sesión (no sirve un PDF) | Dueño |
| Confirmar las licencias de las imágenes ([imagenes.md](imagenes.md)) | Dueño |
| Gráfico de 1024×500, capturas y textos de la ficha (el icono de 512×512 está en `resources/icono-play-512.png`) | Dueño |

## Versión

- `android/app/build.gradle`: `versionCode 2`, `versionName "1.1"`.
- Sube `versionCode` en **cada** archivo que envíes. Play no acepta un número repetido.
- `targetSdk` 37. Play exige al menos API 36 desde el 31-08-2026 ([requisito](https://developer.android.com/google/play/requirements/target-sdk)).
- `minSdk` 26: quedan fuera Android 7.1 y anteriores.

## Generar el `.aab` firmado

1. En PowerShell, en la raíz: `npm ci`, `npm test`, `npm run android:sync`.
2. En Android Studio: **Build → Generate Signed App Bundle**.
3. Guarda el keystore y sus contraseñas **fuera del proyecto** y con respaldo. Activa la firma de apps de Play.
4. La versión de lanzamiento usa minificación: pruébala en un teléfono antes de enviarla.

## Política de privacidad

- Play pide el enlace en la consola **y** un enlace o texto dentro de la app ([User Data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en)). La app muestra un resumen en «Zona de adultos» → «Privacidad».

## Seguridad de los datos (borrador)

Play llama «recopilar» a transmitir datos fuera del dispositivo. Lo que solo se procesa en el dispositivo no se declara ([ayuda](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en)).

| Dato | Propuesta |
|---|---|
| Estrellas, logros, decisión sobre el micrófono | No se recopilan: no salen del dispositivo |
| Grabaciones de voz o sonido | **Declarar como recopiladas**, opcionales, para el funcionamiento de la app |
| Identificadores, ubicación, contactos, fotos | No se recopilan |

Sobre la voz: la app no la envía por sí misma, pero el reconocedor del sistema puede hacerlo. La ayuda de Google no resuelve este caso, así que la propuesta es la opción prudente y la decisión es del dueño. No marques «procesamiento efímero» si no puedes comprobar qué hace el reconocedor con el audio.

## Público objetivo y clasificación

- Elige solo las edades para las que se diseñó la app (propuesta: hasta 5 y de 6 a 8 años; confírmalo en T61). Con público solo infantil se aplica la [política de Familias](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en).
- Cuestionario de clasificación (IARC): sin violencia, sexo, lenguaje fuerte, drogas, apuestas, chat, contenido de usuarios, ubicación ni compras. El resultado lo asigna el cuestionario.
- Anuncios: no.
- No presentar la app como tratamiento, diagnóstico o app médica.

## Requisitos para familias

| Requisito | Estado |
|---|---|
| Sin SDK de anuncios ni analítica | Cumple: solo Capacitor y sus complementos de voz |
| Sin ubicación ni identificadores publicitarios | Cumple |
| Informar el uso del micrófono antes de pedirlo | Cumple: pantalla para adultos antes del permiso |
| Permisos | `RECORD_AUDIO` (opcional) e `INTERNET` |
| Cumplir la ley aplicable | Pendiente: ver «Marco legal» en [privacidad.md](privacidad.md) |

## Pruebas en Play

1. Prueba interna con el `.aab` firmado.
2. Si la cuenta es personal y se creó después del 13-11-2023, antes de producción se necesita una prueba cerrada con al menos 12 personas inscritas durante 14 días seguidos ([requisito](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)). Se puede aprovechar para T62.
