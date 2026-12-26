<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/56d57886-854d-4161-84e7-8ecd5c65d6e4

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Publicar en Google Play

La app incluye una plataforma Android generada con Capacitor (`com.hablajuega.chile`).

Requisitos:

- Android Studio con Android SDK instalado.
- Java 17.
- Node.js 20 o superior.

Sincronizar los cambios web con Android:

`npm run android:sync`

Abrir el proyecto nativo:

`npm run android:open`

En Android Studio, configura el SDK y genera el paquete desde `Build > Generate Signed Bundle / APK > Android App Bundle`. Selecciona `release`, crea o elige un keystore propio y genera el archivo `.aab` para subirlo a Google Play Console. No compartas el keystore ni sus contraseñas.
# habla-y-juega-chile
