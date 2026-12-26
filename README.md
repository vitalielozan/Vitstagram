# My Social App

O rețea socială simplă unde poți să îți creezi un cont, să adaugi prieteni, să publici texte și imagini și să dai like la postări.

Interfața folosește React, Redux Toolkit și Material UI. Serverul folosește Node.js și Express, iar datele sunt stocate în MongoDB.

## Cum pornești aplicația

Ai nevoie de Node.js, npm și o bază de date MongoDB.

### 1. Configurează serverul

Creează fișierul `server/.env`. Dacă folosești MongoDB local, pornește serviciul și adaugă în fișier următoarele valori.

```env
MONGO_URL=mongodb://127.0.0.1:27017
JWT_SECRET=cheia_ta_secreta
PORT=5500
```

Înlocuiește `cheia_ta_secreta` cu o cheie aleatorie. Dacă folosești MongoDB Atlas, pune adresa de conectare în `MONGO_URL`.

### 2. Pornește serverul

Deschide un terminal în folderul principal al proiectului și rulează

```bash
cd server
npm ci
npm run dev
```

### 3. Pornește interfața

Deschide un al doilea terminal în folderul principal și rulează

```bash
cd client
npm ci
npm run dev
```

Deschide în browser adresa afișată de Vite, de obicei `http://localhost:5173`.
