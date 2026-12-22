<div align="center">

# OpenClassrooms - Eco-Bliss-Bath
### Tests automatisés avec Cypress
</div>

<p align="center">
    <img src="https://img.shields.io/badge/MariaDB-v11.7.2-blue">
    <img src="https://img.shields.io/badge/Symfony-v6.2-blue">
    <img src="https://img.shields.io/badge/Angular-v13.3.0-blue">
    <img src="https://img.shields.io/badge/Cypress-v16.3.0-green">
  <br><br><br>
</p>

# Prérequis
Pour démarrer cet applicatif web et lancer les tests, vous devez avoir les outils suivants :
- Docker
- NodeJs
- Le navigateur Chrome (navigateur utilisé pour la campagne de tests)

# Installation et démarrage
Clonez le projet pour le récupérer :

git clone https://github.com/AMEDJI/Eco-Bliss-Bath-tests-Cypress.git
cd Eco-Bliss-Bath-tests-Cypress

Démarrez l'API avec sa base de données :

docker compose up -d

## Démarrer le frontend
Rendez-vous dans le dossier frontend, installez les dépendances, puis lancez le site :

cd ./frontend
npm install
npm start

Le site est alors disponible sur http://localhost:4200.

# Tests automatisés

## Installation de Cypress
Dans un second terminal, à la racine du projet :

npm install

## Compte de test
Les tests utilisent le compte `test2@test.fr` / `testtest`, rangé dans `cypress/fixtures/user.json`.

## Réinitialiser les données avant une campagne
Certains tests ajoutent des produits au panier et modifient donc le stock.
Pour retrouver les données de départ avant chaque campagne :
docker compose down
mv mysql mysql_ancien
docker compose up -d

Attendre environ 1 minute que la base soit prête.

## Lancer les tests
Tous les tests, sans interface, avec Chrome (génère le rapport dans le terminal) :
npx cypress run --browser chrome

Avec l'interface graphique de Cypress :

npx cypress open


## Contenu des tests (19 tests, dossier `cypress/e2e`)
| Fichier | Nombre | Ce qui est testé |

| `api.cy.js` | 8 | Requêtes API : connexion, panier, produits, avis |
| `connexion.cy.js` | 2 | Connexion avec un bon et un mauvais mot de passe |
| `panier.cy.js` | 4 | Ajout au panier, stock, quantité limite, produit en rupture |
| `smoke.cy.js` | 3 | Présence des champs et boutons essentiels et du champ de disponibilité  produit |
| `xss.cy.js` | 1 | Faille XSS dans l'espace commentaire |
| `premier-test.cy.js` | 1 | Affichage de la page d'accueil |

## Résultats de la campagne (22/12/2026, Chrome)
19 tests : 16 réussis, 3 en échec.
Les 3 échecs sont des **bugs réels** de l'application, décrits dans le bilan (rapports d'incident) :
- un produit en rupture de stock peut être ajouté au panier (tests 7 et 14) ;
- une quantité supérieure à 20 peut être ajoutée au panier (test 13).

Ces tests deviendront verts une fois les bugs corrigés et serviront de tests de non-régression.