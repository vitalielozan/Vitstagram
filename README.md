# My Social App

My Social App ist ein einfaches soziales Netzwerk. Du kannst ein Konto erstellen, Freunde hinzufügen, Texte und Bilder posten und Beiträge liken.

Die Benutzeroberfläche verwendet React, Redux Toolkit und Material UI. Der Server läuft mit Node.js und Express. Die Daten werden in MongoDB gespeichert.

## So startest du die App

Du brauchst Node.js, npm und eine MongoDB-Datenbank.

### 1. Server einrichten

Erstelle die Datei `server/.env`. Wenn du MongoDB lokal verwendest, starte den MongoDB-Dienst und trage die folgenden Werte in die Datei ein.

```env
MONGO_URL=mongodb://127.0.0.1:27017
JWT_SECRET=dein_geheimer_schluessel
PORT=5500
```

Ersetze `dein_geheimer_schluessel` durch einen zufällig generierten Schlüssel. Wenn du MongoDB Atlas verwendest, trage die Verbindungsadresse unter `MONGO_URL` ein.

### 2. Server starten

Öffne ein Terminal im Hauptordner des Projekts und führe diese Befehle aus.

```bash
cd server
npm ci
npm run dev
```

### 3. Benutzeroberfläche starten

Öffne ein zweites Terminal im Hauptordner des Projekts und führe diese Befehle aus.

```bash
cd client
npm ci
npm run dev
```

Öffne die von Vite angezeigte Adresse im Browser. Meistens ist das `http://localhost:5173`.
