# Keloar — Vélos vintage

Boutique en ligne de **vélos vintage** (pièces uniques), publiée sur
[keloar.com](https://keloar.com) par GitHub Pages : chaque modification envoyée sur la
branche `master` est en ligne en une à deux minutes (voir `.github/workflows/static.yml`).

Site statique en **HTML, CSS et JavaScript vanilla** : aucune bibliothèque, aucune étape de
compilation. Style « atelier vintage chic » : crème, vert anglais et laiton, typographies
*Playfair Display* et *Jost*.

## Contenu

```
index.html              La boutique : accueil, philosophie, collection, atelier,
                        guide des tailles, FAQ, formulaire de demande
mentions-legales.html   Mentions légales (à compléter)
confidentialite.html    Politique de confidentialité (Loi 25)
404.html                Page « introuvable »
css/style.css           Tous les styles (couleurs en haut du fichier)
js/main.js              Animations, filtres, fiches vélo, sélection, formulaire
images/velos/           Photos des vélos (3 par vélo, WebP)
images/hero-velo.webp   Photo de l'accueil
sitemap.xml, robots.txt Référencement
```

## Les vélos

Les 44 vélos, leurs prix (en euros), tailles, descriptions et photos proviennent du site
du fournisseur, velosvintagesdugrenier.com (Les Bicyclettes du Grenier), avec son accord.
Seuls les vélos disponibles avec un prix ont été repris ; les accessoires, cadres seuls et
vêtements ne sont pas en vente sur Keloar.

Toutes les données d'un vélo sont dans `index.html`, en deux endroits :
- la **carte** du vélo dans la grille (`<article class="card" data-id="…">`) ;
- le bloc **`<script type="application/json" id="bikes-data">`** en bas de page, qui
  alimente la fiche détaillée (photos, prix, taille, description, programme d'atelier).

Pour **retirer un vélo vendu** : supprimez sa carte et son entrée dans `bikes-data`.
Pour en ajouter un, le plus simple est de demander une mise à jour du catalogue.

## Fonctionnalités

- **Intro** : un vélo se dessine trait par trait, puis le rideau vert se lève.
- **Collection** : filtres par type et par taille, tri par prix, « voir plus » avec barre de
  progression, cartes qui glissent vers leur nouvelle place, deuxième photo au survol.
- **Fiche vélo** : galerie (flèches, miniatures, clavier, glisser au doigt), caractéristiques,
  description, programme de révision ; lien direct partageable (`keloar.com/#fiche-…`).
- **Ma sélection** : cœur sur chaque vélo, tiroir avec total, envoi d'une seule demande pour
  plusieurs vélos (mémorisée dans le navigateur).
- **Formulaire** : prérempli avec les vélos choisis, envoyé par courriel à
  info@keloar.com via [FormSubmit](https://formsubmit.co). La première demande déclenche un
  courriel d'activation de FormSubmit : cliquez le lien reçu.
- **Animations** : titres révélés mot par mot, photos dévoilées et en parallaxe, texte qui
  s'allume au défilement, atelier en défilement horizontal, bandeau des marques, badge rotatif,
  curseur « Voir » sur les photos, boutons magnétiques, grand logo animé en pied de page.
- Tout s'affiche sans mouvement si l'utilisateur a activé « réduire les animations ».
- SEO : données structurées (boutique, liste des 44 produits avec prix en EUR, FAQ),
  balises de partage, sitemap.

## Lancer le site en local

```bash
python3 -m http.server 8000
# puis ouvrez http://localhost:8000
```

## Couleurs

En haut de `css/style.css` : `--cream` (fond), `--green` (vert anglais), `--brass` (laiton),
`--ink` (texte).

## Crédits

Photos des vélos : Les Bicyclettes du Grenier (velosvintagesdugrenier.com), utilisées avec
l'accord du fournisseur.
