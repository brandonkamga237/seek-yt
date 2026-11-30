# seek-yt

Agent IA de découverte et de recommandation de créateurs YouTube spécialisés en technologie.

L'utilisateur décrit en langage naturel ce qu'il veut apprendre, son niveau, ses préférences et
ses contraintes. Un LLM analyse la demande, puis un système de recommandation (Knowledge-Based +
Content-Based) classe les créateurs les plus pertinents dans une base PostgreSQL et explique
pourquoi chacun correspond.

## Structure

| Dossier | Rôle | État |
| ------- | ---- | ---- |
| `web/`  | Interface de chat (React + Vite + Tailwind) | prototype, l'agent ne répond pas encore |
| `api/`  | Backend (LLM, recommandation, PostgreSQL)   | vide pour l'instant |

## Feuille de route

1. Prototype de l'interface de chat, sans authentification (en cours)
2. API + analyse de la demande par LLM
3. Base PostgreSQL de créateurs, constituée à la main
4. Recommandation Knowledge-Based + Content-Based, avec explications
5. Enrichissement automatique via la YouTube Data API

## Lancer le web

```bash
cd web
npm install
npm run dev
```
