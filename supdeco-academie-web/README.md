# Supdeco Académie – Application Web (React)

Interface web monopage (SPA) consommant l'API REST Supdeco Académie, développée avec React, Vite, TanStack Query, React Hook Form, Zod et React Router.  
**Auteur :** NDIAYE Mame Mariama — Master 1 MIAGE (Supdeco Dakar)  
**Dépôt GitHub :** https://github.com

## Prérequis
- Node.js 24 LTS (ou 20+) et npm
- L'API REST `supdeco-academie-api` démarrée sur `http://localhost:8080`

## Installation et lancement
1. Copier `.env.example` en `.env.development` et vérifier l'URL de l'API (`VITE_API_URL=http://localhost:8080`).
2. Installer les dépendances : `npm install`
3. Lancer le serveur de développement : `npm run dev`
4. Ouvrir `http://localhost:5173` dans le navigateur.

## Comptes de démonstration

| Rôle | Identifiant | Mot de passe | Parcours démonstration |
| :--- | :--- | :--- | :--- |
| **ADMIN** | `admin` | `Admin#2026` | Création/modification/suppression de cours, ajout d'étudiants, inscriptions, notes, export PDF |
| **ENSEIGNANT** | `prof.ndiaye` | `Prof#2026` | Consultation des cours, pagination/filtre étudiants, inscription, saisie de notes, export PDF |
| **ETUDIANT** | `MAT001` | `Etu#2026` | Consultation des cours, relevé de notes, moyenne pondérée, export PDF (`/mon-releve`), blocage `/403` |

## Tests et qualité
```bash
npm run lint       # Vérification statique oxlint (0 warning, 0 error)
npm run test:run   # Exécution des 16 tests automatisés (Vitest + React Testing Library)
npm run build      # Compilation de production (Vite)
```

## Fonctionnalités bonus réalisées
- [x] Export PDF des relevés de notes (téléchargement sécurisé via `fetch` + `blob()` et `Content-Disposition`)
