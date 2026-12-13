# Devoir économie

Site de révision pour le devoir de **Financement et régulation de l’économie** (BUT TC, 3e année).

**Site en ligne :** https://tomslt.github.io/devoir-economie-fiche/

Le devoir porte sur l’ensemble du cours, avec trois questions annoncées par le professeur : une sur les grands auteurs, une sur le financement, une sur les crises économiques et financières. Le site suit exactement cette structure.

## Ce que contient le site

| Espace | Contenu |
| --- | --- |
| Accueil | Progression globale, carte des 37 notions (un segment par notion), accès aux trois chapitres et à la révision express |
| Cours | 37 fiches en sept parties (définition, explication, mécanisme, exemple, à retenir, erreur à éviter, question type devoir), 8 synthèses, schémas et graphique interactif des fonds prêtables |
| Flashcards | 120 cartes, retournement, « Je savais » / « Je ne savais pas », répétition espacée (boîtes de Leitner), paquet des cartes difficiles |
| Entraînement | 176 QCM corrigés (45 auteurs, 59 financement, 72 crises) en trois niveaux, avec l’explication de chaque mauvaise réponse et une question de relance après une erreur ; 11 exercices chiffrés avec correction pas à pas et variantes |
| Mode examen | 6 sujets blancs (Q1 auteurs, Q2 financement, Q3 crises), chronomètre facultatif, sauvegarde automatique, proposition de réponse, mots-clés, oublis fréquents et grille d’auto-évaluation sur 20 |
| Révision express | Session de 10 à 15 minutes : rappel des erreurs, 5 flashcards, 5 QCM, une question à rédiger |
| À revoir, progression | Notions en erreur, historique des sessions, export et import de la progression |
| Sources | Les supports utilisés et les points à vérifier (contradictions ou valeurs approximatives relevées dans les documents) |

La progression est enregistrée dans le navigateur (localStorage), sans compte. Le site fonctionne hors connexion après une première visite.

## Règles suivies pour le contenu

- Les supports du cours sont la référence : *Histoire de la pensée économique*, *Finance* (notes), dossier *Financement de l’économie*, dossier *Crises financières*, fiche de révision Word et consigne du professeur.
- Tout ajout extérieur aux supports est signalé dans les fiches par l’encadré **« Complément hors supports »**.
- Les contradictions ou valeurs douteuses des documents sont signalées par **« Point à vérifier dans tes supports »** et listées sur la page Sources.
- Les valeurs lues sur des graphiques sont indiquées comme approximatives. Les variantes d’exercices utilisent des données inventées, présentées comme telles.
- La détection des mots-clés en mode examen est un repère indicatif : elle ne note pas la qualité de la rédaction.

## Développement

```bash
npm install
npm run dev      # serveur local
npm test         # vérifications du contenu (Vitest)
npm run build    # vérification TypeScript + build de production dans dist/
```

Projet React 19 + TypeScript + Vite, sans dépendance payante ni API externe.

```
src/
  data/          contenu pédagogique (fiches, synthèses, QCM, flashcards, exercices, examens, sources)
  lib/           routeur, sauvegarde de la progression, calcul de maîtrise, sélection des questions
  components/    mise en page, texte riche, schémas et graphiques
  pages/         les écrans du site
  styles/        feuille de style
tests/           tests du contenu et des exercices
```

Les textes du dossier `src/data` utilisent une syntaxe légère : `**gras**`, `[[id-de-fiche|lien]]`, `{{texte à trous}}`, listes `- `, et des blocs `::formula`, `::flow`, `::table`, `::note complement`, `::figure`.

## Déploiement

Chaque push sur `main` lance le workflow `.github/workflows/deploy.yml` : tests, build, puis publication de `dist/` sur la branche `gh-pages`. GitHub Pages sert cette branche (réglage : *Settings → Pages → Deploy from a branch → gh-pages / root*).
