# Werkaholic AI – iOS-Projekt (xtool)

Baut die Web-App aus `dist-ios/` als native iOS-App (WKWebView) und erzeugt
eine signierte IPA – ohne Mac, direkt auf Linux.

- Bundle-ID: `com.werkaholic.ai` (wie in `capacitor.config.ts`)
- App-Name: Werkaholic AI
- Icon: `Resources/icon-1024.png` (aus `Resources/icon.svg`)
- Web-Inhalt: `Sources/WerkaholicAI/Web/` (Kopie des Vite-Builds mit `--base ./`)

## Bauen

```bash
cd /home/frank/work/werkaholic-ai/ios-xtool/WerkaholicAI
./build-ipa.sh
```

Das Script

1. baut `dist-ios/` frisch (`npx vite build --base ./`),
2. kopiert es in `Sources/WerkaholicAI/Web/`,
3. baut und signiert mit `xtool dev build --configuration release --sign --ipa`,
4. legt die IPA unter `xtool/WerkaholicAI.ipa` und `/home/frank/Schreibtisch/Werkaholic-AI.ipa` ab.

Voraussetzungen (sind auf diesem Rechner installiert):

- Swift 6.4 (`~/.local/share/swiftly`) – muss im `PATH` liegen
- xtool-AppImage: `/home/frank/tools/xtool-appimage/xtool.AppImage`
- Darwin-SDK: `xtool sdk status` → „Darwin SDK is installed"
- Apple-ID-Login: `xtool auth status` (Team `77KFN2NXT8`)

## Auf dem iPad installieren

```bash
XTOOL=/home/frank/tools/xtool-appimage/xtool.AppImage
$XTOOL devices                      # iPad per USB verbinden
$XTOOL install xtool/WerkaholicAI.ipa
```

Das iPad muss entsperrt sein und (einmalig) „Diesem Computer vertrauen" bestätigt haben.
Beim ersten Start ggf. unter *Einstellungen → Allgemein → VPN & Geräteverwaltung*
den Entwickler-Zertifikaten vertrauen.

## Hinweise

- Quelle ist der lokale Stand `/home/frank/work/werkaholic-ai`.
  Der aktuelle `main` auf GitHub (= Vercel-Deployment) baut zwar, crasht aber im
  Browser mit `Cannot read properties of null (reading 'useCallback')`, weil React
  über die `importmap` von `aistudiocdn.com` geladen wird statt gebündelt zu sein.
  Deshalb wurde die IPA aus dem funktionierenden lokalen Build erzeugt.

- Mit der kostenlosen Apple-ID ist die Signatur **7 Tage** gültig; danach App
  neu installieren (IPA ist bereits gebaut, `xtool install` reicht).
- Die Web-App läuft offline aus dem Bundle. Funktionen, die Netz brauchen
  (Firebase, KI-API, Marktplatz-Suche), benötigen weiterhin Internet.
- Service-Worker/AdSense funktionieren in der WKWebView nicht – die App läuft
  trotzdem normal, die Registrierung schlägt nur still fehl.
- `xtool dev build` braucht ein Pseudo-TTY (`script -qec …`), sonst bricht es
  wegen eines SwiftNIO/epoll-Bugs ab (xtool-org/xtool#268).
