# VagliALO copriWC

App Android (e web) per trovare il **copriwater giusto** per un vaso sanitario:
dalla **forma** del vaso, dalle **misure** prese col metro o da una **foto**.
Di [Alesi Edilizia](https://www.alesiedilizia.com).

## Scaricare l'app

- **Google Play**: in arrivo.
- **APK da installare a mano**: nella pagina [Releases](../../releases) scarica il file
  `VagliALO-copriWC-x.y.z.apk` dell'ultima versione e aprilo sul telefono
  (Android 7 o successivo; serve consentire l'installazione da questa fonte).

## Com'è fatta

- `www/` – l'app vera e propria (HTML, CSS, JavaScript, catalogo `db.json`), funziona senza internet.
- `android/` – il guscio Android generato con [Capacitor](https://capacitorjs.com) 8, target Android 16 (API 36).
- `docs/` – pagine pubblicate con GitHub Pages, tra cui l'[informativa privacy](docs/privacy.html).
- `store/` – icona, grafica e screenshot per la scheda di Google Play.

## Compilare

Servono Node.js 22, JDK 21 e Android SDK 36.

```bash
npm ci
npm run android:sync          # copia www/ nel progetto Android
cd android && ./gradlew assembleDebug    # APK di prova
```

Per la versione firmata (`bundleRelease` / `assembleRelease`) serve il file
`android/keystore.properties` con la chiave di firma, che **non** è nel repository.

## Rilasci automatici

- Ogni modifica su `main` compila un APK di prova (scheda *Actions*).
- Creando un tag `v1.2.3` GitHub compila l'app firmata (`.aab` per Google Play e `.apk`),
  la pubblica nella pagina *Releases* e, se configurato, la carica su Google Play.
  I secrets necessari sono descritti in `.github/workflows/release.yml`.

© Alesi Edilizia. Tutti i diritti riservati.
