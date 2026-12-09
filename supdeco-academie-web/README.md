@'
# Observations du cache TanStack Query (TD 7)

## 1. Navigation entre les pages d'étudiants (Page 1 -> Page 2 -> Page 1)
- **Nombre d'appels HTTP émis :** 2 appels au total (`page=0` puis `page=1`).
- **Explication :** Chaque page possède sa propre clé de requête (`['etudiants', { page, size, filiereCode }]`). Au retour à la page 1, la donnée est déjà en cache et fraîche (`staleTime` de 30 s), donc aucun nouvel appel réseau n'est déclenché.

## 2. Bascule entre Cours et Étudiants (< 30 s puis > 30 s)
- **Retour en moins de 30 secondes :** Aucun appel HTTP n'est émis. La donnée est encore **fraîche (fresh)** et s'affiche immédiatement depuis le cache.
- **Retour après 30 secondes :** La donnée est devenue **périmée (stale)**. Elle s'affiche immédiatement depuis le cache (sans écran vide ni clignotement), tout en déclenchant une requête de rafraîchissement en arrière-plan.
'@ | Set-Content -Path NOTES.md -Encoding utf8
