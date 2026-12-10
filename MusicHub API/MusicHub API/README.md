# Music Library API

Backend NestJS + TypeORM + PostgreSQL. Trei entitati in lant ierarhic:

```
Artist (1) ---- (N) Album (1) ---- (N) Track
```

Vezi `TOR.md` pentru cerintele complete ale proiectului si
`schema.dbml` pentru diagrama bazei de date (paste pe dbdiagram.io).

## Frontend

Interfata web (HTML + JavaScript simplu, fara dependinte) se afla in `public/index.html`
si este servita direct de backend. Dupa pornirea aplicatiei deschide
`http://localhost:3000` — poti vedea/adauga/edita/sterge artisti, albume si piese,
cauta dupa nume, vedea statisticile artistului si topul albumelor.

## Rulare locala (fara Docker)

1. Instaleaza PostgreSQL local, creeaza user + baza:
```sql
CREATE USER musicuser WITH PASSWORD 'musicsecret';
CREATE DATABASE musicdb OWNER musicuser;
```
2. Copiaza `.env.local.example` peste `.env` (sau editeaza `.env` si pune `DB_HOST=localhost`).
3. Instaleaza dependintele si porneste:
```bash
npm install
npm run start:dev
```
Aplicatia: `http://localhost:3000`. Swagger: `http://localhost:3000/api/docs`.

## Rulare cu Docker

Asigura-te ca in `.env` este `DB_HOST=db` (valoarea implicita din acest fisier), apoi:
```bash
docker compose up --build
```
Porneste 2 containere: `app` (NestJS) si `db` (PostgreSQL).

## Utilizatori si autentificare (JWT)

Tabelul `users` are campurile `id`, `email` (unique), `password` (hash bcrypt), `role`, `created_at`.
Endpointuri disponibile in Swagger (sectiunea **Auth**):
- `POST /auth/register` — inregistrare (rol `user`)
- `POST /auth/login` — login, returneaza un token JWT

Contul de admin se creeaza automat la pornire din `.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`,
implicit `admin@example.com` / `admin123`). Variabile: `JWT_SECRET`, `JWT_EXPIRES_IN` (implicit `24h`).

Endpointurile CRUD pentru artists, albums si tracks sunt deschise (nu cer token), ca sa poata fi
testate direct din Swagger si din frontend. Guard-urile (`JwtAuthGuard`, `RolesGuard`) sunt
implementate in `src/auth/` si pot fi activate pe orice endpoint.

## Date de exemplu (seed)

La prima pornire, daca baza de date este goala, se adauga automat 5 artisti (Pink Floyd, Queen,
Nirvana, Radiohead, Daft Punk), cate 2 albume fiecare si piesele lor. Se dezactiveaza cu `SEED_DATA=false` in `.env`.

## Colectia personala (utilizatori)

Catalogul este comun, iar fiecare utilizator isi face propria colectie din albumele existente
si le da un rating personal (tabelul de legatura `user_albums`, relatie many-to-many).
Rutele `/collection` cer un utilizator logat (token JWT):

| Metoda | Ruta | Descriere |
|---|---|---|
| GET | /collection | Colectia mea |
| GET | /collection/stats | Numar albume + rating mediu personal |
| POST | /collection | Adauga un album: `{ "albumId": 1, "rating": 9 }` |
| PUT | /collection/:albumId | Schimba ratingul meu: `{ "rating": 8.5 }` |
| DELETE | /collection/:albumId | Scoate albumul din colectie |

In Swagger: `POST /auth/register` (sau login ca admin) → `POST /auth/login` → copiaza `accessToken`
→ butonul **Authorize** → lipeste tokenul. In frontend: butoanele **Register / Login**,
apoi **♥ Add to my collection** pe un album si sectiunea **My collection**.

## Structura proiectului

```
src/
├── artist/   (Artist — nivel 1, parinte)
├── album/    (Album  — nivel 2, copil al Artist, parinte al Track)
├── track/    (Track  — nivel 3, copil al Album)
├── collection/ (UserAlbum — colectia personala a utilizatorului)
├── seed/     (date de exemplu la prima pornire)
├── users/    (User — entitate + serviciu, creare admin la pornire)
└── auth/     (register, login, JwtStrategy, JwtAuthGuard, RolesGuard, @AdminOnly)
```

Fiecare modul contine: `*.entity.ts`, `dto/create-*.dto.ts`, `dto/update-*.dto.ts`,
`*.service.ts`, `*.controller.ts`, `*.module.ts`.

## Endpointuri

### Auth
| Metoda | Ruta | Descriere |
|---|---|---|
| POST | /auth/register | Inregistrare (rol `user`) |
| POST | /auth/login | Login, returneaza `accessToken` |

### Artists
| Metoda | Ruta | Descriere |
|---|---|---|
| POST | /artists | Creeaza un artist |
| GET | /artists | Toti artistii |
| GET | /artists/search?q=... | Cauta artisti dupa nume |
| GET | /artists/:id | Un artist dupa ID |
| GET | /artists/:id/albums | **Ruta imbricata**: albumele unui artist |
| GET | /artists/:id/stats | Statistici (nr. albume, rating mediu) |
| PUT | /artists/:id | Actualizeaza un artist |
| DELETE | /artists/:id | Sterge un artist |

### Albums
| Metoda | Ruta | Descriere |
|---|---|---|
| POST | /albums | Creeaza un album (necesita `artistId`) |
| GET | /albums | Toate albumele |
| GET | /albums/search?q=... | Cauta albume dupa titlu |
| GET | /albums/top-rated?limit=5 | Topul albumelor dupa rating |
| GET | /albums/:id | Un album dupa ID |
| GET | /albums/:id/tracks | **Ruta imbricata**: piesele unui album |
| PUT | /albums/:id | Actualizeaza un album |
| DELETE | /albums/:id | Sterge un album |

### Tracks
| Metoda | Ruta | Descriere |
|---|---|---|
| POST | /tracks | Creeaza o piesa (necesita `albumId`) |
| GET | /tracks | Toate piesele |
| GET | /tracks/search?q=... | Cauta piese dupa titlu |
| GET | /tracks/:id | O piesa dupa ID |
| PUT | /tracks/:id | Actualizeaza o piesa |
| DELETE | /tracks/:id | Sterge o piesa |

## Exemplu de flux complet (prin Swagger)

1. `POST /artists` → `{ "name": "Pink Floyd", "genre": "Progressive Rock", "country": "UK" }`
2. `POST /albums` → `{ "title": "The Dark Side of the Moon", "releaseYear": 1973, "rating": 9.5, "artistId": 1 }`
3. `POST /tracks` → `{ "title": "Time", "durationSeconds": 413, "trackNumber": 4, "albumId": 1 }`
4. `GET /artists/1/albums` → vezi albumul creat la pasul 2
5. `GET /albums/1/tracks` → vezi piesa creata la pasul 3
6. `GET /artists/1/stats` → `{ "totalAlbums": 1, "averageAlbumRating": 9.5 }`
