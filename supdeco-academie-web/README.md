# 1. Créer .env.example (sans secret)
@'
VITE_API_URL=http://localhost:8080
'@ | Set-Content -Path .env.example -Encoding utf8

# 2. Remplir README.md
@'
# Supdeco Académie – Application Web (React)

Interface web de gestion académique (cours, étudiants, inscriptions, notes et relevé étudiant) développée avec React, Vite, TanStack Query, React Hook Form, Zod et React Router.  
**Auteur :** NDIAYE Mame Mariama (M1 Génie Logiciel – Supdeco Dakar).

## Prérequis
- Node.js 24 LTS (ou 20+) et npm
- L'API REST `supdeco-academie-api` démarrée sur `http://localhost:8080`

## Installation et lancement
1. Copier `.env.example` en `.env.development` et vérifier l'URL de l'API :
   ```bash
   cp .env.example .env.development
   ```
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Lancer le serveur de développement :
   ```bash
   npm run dev
   ```
4. Ouvrir `http://localhost:5173` dans le navigateur.

## Comptes de démonstration

| Rôle | Identifiant | Mot de passe |
|---|---|---|
| ADMIN | `admin` | `Admin#2026` |
| ENSEIGNANT | `prof.ndiaye` | `Prof#2026`|
| ETUDIANT | `MAT001` | `Etu#2026` |

## Tests et qualité
```bash
npm run lint
npm run test:run
npm run build
```

## Structure du projet
```text
src/
├── api/          # Client HTTP centralisé (fetch, ApiError, endpoints)
├── auth/         # Contexte d'authentification JWT, décodage, gardes RequireRole
├── components/   # Composants réutilisables et formulaires (CoursForm, EtudiantForm...)
├── hooks/        # Hooks TanStack Query (requêtes et mutations)
├── pages/        # Pages de l'application (Login, Accueil, Cours, Étudiants, Relevé)
└── schemas/      # Règles de validation Zod alignées sur l'API
```

## Fonctionnalités bonus réalisées
- [ ] Export PDF des relevés de notes
- [ ] E-mail de confirmation d'inscription
- [ ] Déploiement Docker complet
'@ | Set-Content -Path README.md -Encoding utf8
