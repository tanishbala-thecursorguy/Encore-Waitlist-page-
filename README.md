# Encore Waitlist Landing Page

Eine premium, minimalistische Waitlist-Landing-Page für die Musik-App Encore mit funktionierendem Countdown-Timer und 3D gepunkteter Oberflächen-Animation.

## Tech Stack

- **Next.js 14** mit App Router
- **TypeScript**
- **Tailwind CSS**
- **Three.js** für 3D-Animation
- **next-themes** für Theme-Management
- **shadcn/ui** Struktur

## Features

- **3D Gepunktete Oberflächen-Animation**: Subtile Three.js-basierte Hintergrundanimation
- **Dunkles Design**: Premium schwarzes Theme mit lila Akzenten (#7B2CBF)
- **Countdown-Timer**: Großer, zentraler Timer mit Tagen, Stunden und Minuten
- **E-Mail-Anmeldung**: Moderne Eingabemaske mit Submit-Button
- **Interaktive Logik**: Bei jeder Anmeldung wird der Timer um genau 1 Minute reduziert
- **Persistenz**: Timer-Zustand wird im localStorage gespeichert
- **Responsive Design**: Funktioniert auf allen Bildschirmgrößen

## Installation

1. **Abhängigkeiten installieren:**
```bash
npm install
```

2. **Entwicklungsserver starten:**
```bash
npm run dev
```

3. **Im Browser öffnen:**
Öffne [http://localhost:3000](http://localhost:3000) in deinem Browser.

## Projektstruktur

```
Waitlist encore/
├── app/
│   ├── layout.tsx          # Root Layout mit Theme Provider
│   ├── page.tsx            # Haupt-Waitlist-Seite
│   └── globals.css         # Globale Styles
├── components/
│   ├── ui/
│   │   └── dotted-surface.tsx  # Three.js 3D Animation Komponente
│   └── theme-provider.tsx      # Theme Provider Wrapper
├── lib/
│   └── utils.ts            # Utility-Funktionen (cn für Tailwind)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## Backend-Integration

Um die E-Mail-Anmeldungen an dein Backend zu senden, bearbeite die `handleSubmit` Funktion in `app/page.tsx`:

```typescript
// In app/page.tsx, handleSubmit Funktion
const response = await fetch('/api/waitlist', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ email }),
});

if (!response.ok) {
  throw new Error('Failed to submit email');
}
```

Erstelle dann eine API-Route unter `app/api/waitlist/route.ts`:

```typescript
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { email } = await request.json();
  
  // Hier deine Backend-Logik
  // z.B. Datenbank speichern, E-Mail-Service aufrufen, etc.
  
  return NextResponse.json({ success: true });
}
```

## Countdown-Logik

- Der Timer startet mit **150 Tagen, 44 Stunden, 31 Minuten**
- Bei jeder erfolgreichen E-Mail-Anmeldung wird **genau 1 Minute (60 Sekunden)** abgezogen
- Der Timer läuft kontinuierlich weiter (aktualisiert sich jede Sekunde)
- Der Zustand wird im localStorage gespeichert, damit er auch nach Seitenneuladung erhalten bleibt

## 3D Animation

Die `DottedSurface` Komponente verwendet Three.js, um eine subtile 3D gepunktete Oberflächen-Animation zu erstellen. Die Animation:
- Erstellt ein 3D-Grid aus Partikeln
- Animiert die Partikel mit Sinus-Wellen
- Passt sich automatisch an die Fenstergröße an
- Unterstützt Dark/Light Theme (aktuell auf Dark eingestellt)

## Anpassungen

### Farben
- Hintergrund: `#000000` (schwarz)
- Akzent: `#7B2CBF` (lila)
- Eingabefeld: `#1A1A1A` (dunkelgrau)

### Timer-Format
Der Timer wird im Format `DDD : HH : MM` angezeigt (z.B. `150 : 44 : 31`)

## Build für Produktion

```bash
npm run build
npm start
```

## Browser-Kompatibilität

- Chrome/Edge (neueste Version)
- Firefox (neueste Version)
- Safari (neueste Version)
- Mobile Browser (responsive Design)

## Abhängigkeiten

### Haupt-Abhängigkeiten
- `next`: Next.js Framework
- `react` & `react-dom`: React
- `three`: Three.js für 3D-Animation
- `next-themes`: Theme-Management
- `clsx` & `tailwind-merge`: Utility-Funktionen

### Dev-Abhängigkeiten
- `typescript`: TypeScript
- `tailwindcss`: Tailwind CSS
- `@types/three`: TypeScript-Typen für Three.js

## Lizenz

MIT
