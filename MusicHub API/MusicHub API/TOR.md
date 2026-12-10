# Terms of Reference (ToR) — Music Library API

## 1. Project name
**Music Library** — API pentru gestionarea unei colectii personale de muzica
(artisti, albume, piese).

## 2. Problem statement
Utilizatorii care vor sa tina evidenta propriei colectii de muzica (artisti
preferati, albume ascultate, rating-uri personale) nu au o modalitate simpla
si structurata de a face asta fara sa depinda de servicii externe (Spotify,
Last.fm etc.) sau de parsarea unor site-uri terte. Acest proiect rezolva
aceasta problema oferind o baza de date proprie, controlata integral de
utilizator, in care datele sunt introduse manual (prin Swagger/Postman) si
organizate ierarhic.

## 3. Objectives
- Sa ofere un API REST complet pentru gestionarea artistilor, albumelor si
  pieselor muzicale.
- Sa modeleze corect relatiile ierarhice 1-la-mai-multi: un artist are mai
  multe albume, un album are mai multe piese.
- Sa permita cautarea rapida dupa nume/titlu.
- Sa permita utilizatorului sa acorde un rating fiecarui album si sa vada
  statistici agregate (ex: rating mediu per artist, topul albumelor).
- Sa fie usor de rulat local si in container (Docker), pentru reproducibilitate.

## 4. Functional requirements
| # | Cerinta |
|---|---|
| F1 | CRUD complet pentru Artist (create, read all, read by id, update, delete) |
| F2 | CRUD complet pentru Album, legat de un Artist printr-un FK |
| F3 | CRUD complet pentru Track, legat de un Album printr-un FK |
| F4 | Ruta imbricata `GET /artists/:id/albums` — toate albumele unui artist |
| F5 | Ruta imbricata `GET /albums/:id/tracks` — toate piesele unui album |
| F6 | Cautare dupa nume: `GET /artists/search?q=...`, `GET /albums/search?q=...`, `GET /tracks/search?q=...` |
| F7 | Rating per album (1-10), validat la input |
| F8 | Endpoint de agregare: `GET /artists/:id/stats` (nr. albume + rating mediu) |
| F9 | Endpoint de agregare: `GET /albums/top-rated` (top albume dupa rating) |
| F10 | Validarea datelor de intrare prin DTO-uri (class-validator) |
| F11 | Documentatie API prin Swagger (`/api/docs`) |
| F12 | Inregistrare utilizator: `POST /auth/register` (rol implicit `user`, parola hash-uita cu bcrypt) |
| F13 | Login: `POST /auth/login` — returneaza un token JWT (valabil 24h) |
| F15 | Catalog comun (artisti, albume, piese), completat cu date de exemplu la prima pornire (seed) |
| F16 | Colectie personala: utilizatorul logat adauga albume din catalog in colectia sa (`POST /collection`), vede colectia (`GET /collection`), schimba ratingul personal (`PUT /collection/:albumId`) si sterge (`DELETE /collection/:albumId`) |
| F17 | Statistici personale: `GET /collection/stats` (numar albume, rating mediu personal) |
| F14 | Roluri `user` / `admin` stocate in `users.role`; guard-urile `JwtAuthGuard` + `RolesGuard` sunt implementate si pot proteja endpointurile |

## 5. Non-functional requirements
- Aplicatia trebuie sa ruleze atat local (Node.js + PostgreSQL local), cat
  si containerizat (`docker compose up`).
- Cod structurat modular: fiecare entitate are propriul modul
  (entity, dto, service, controller).
- Configuratia bazei de date se face exclusiv prin variabile de mediu (`.env`).

## 6. Out of scope (pentru aceasta versiune)
- Upload de fisiere audio reale — proiectul gestioneaza doar metadate.
- Integrare cu servicii externe (Spotify API, Last.fm etc.).

## 7. Development roadmap (fazele proiectului)
1. **ToR + schema DB** (acest document + diagrama dbdiagram.io).
2. **CRUD in-memory** pentru a valida arhitectura si rutele, fara baza de date reala.
3. **Status intermediar 1** — raport de progres.
4. **Integrare DB reala** (PostgreSQL + TypeORM), rulata prin Docker.
5. **Functionalitati custom**: autentificare JWT cu roluri, cautare, statistici agregate, top albume.
6. **Containerizare completa** (Dockerfile + docker-compose pentru app + db).
7. **Status pre-final 2** — raport final inainte de sustinere.

## 8. Entities overview
- **Artist** (parinte) — id, name, genre, country
- **Album** (copil al Artist, parinte al Track) — id, title, releaseYear, rating, artistId (FK)
- **Track** (copil al Album) — id, title, durationSeconds, trackNumber, albumId (FK)
- **User** — id, email (unique), password (hash bcrypt), role (`user` | `admin`), created_at
- **UserAlbum** (tabel de legatura User <-> Album, many-to-many) — id, userId (FK), albumId (FK), rating personal, addedAt; perechea (userId, albumId) este unica
