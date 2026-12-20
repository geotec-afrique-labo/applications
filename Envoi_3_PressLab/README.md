# Applications GEOTEC — lanceurs à installer

Un lanceur par application du laboratoire. Chacun ouvre son application Apps Script :
- **en plein écran**, sans barre d’adresse ;
- **sans le bandeau Google** ;
- avec **sa propre icône**, la marque GEOTEC et le sigle du module.

Les pages demandent aux moteurs de recherche de ne pas les référencer (balise « noindex ») : on ne les trouve pas en cherchant sur Google, seulement avec l’adresse.

Ce dépôt ne contient ni le code des applications ni aucune donnée. Il n’y a que ces pages, les icônes et les adresses /exec. L’accès reste protégé par les codes de connexion, le nombre de tablettes de la licence et le Journal de chaque application.

Ces fichiers sont produits par `2_Lanceurs_PWA\outils_test_lanceur\construire_lanceurs_modules.js`, à partir de la liste `Lanceur_tablettes_PWA\applications.js`. Après un changement dans cette liste, relancez l’outil, puis redéposez le dossier.

## Mise en ligne (une fois)

1. Sur GitHub, connectée au compte **geotec-afrique-labo** : **New repository**, nom `applications`, **Public**, puis **Create repository**.
2. Cliquez sur **uploading an existing file** et glissez-déposez **tout le contenu** de ce dossier, avec les sous-dossiers. Puis **Commit changes**.
3. Allez dans **Settings > Pages** et choisissez **Deploy from a branch** puis **main / (root)**. Cliquez sur **Save**.
4. Après 1 à 2 minutes, la page d’accueil est en ligne : https://geotec-afrique-labo.github.io/applications/

## Adresses à envoyer

Envoyez l’adresse du lanceur, jamais l’adresse script.google.com.

| Application | Adresse à envoyer |
|---|---|
| Programme d’essais (ingénierie) | https://geotec-afrique-labo.github.io/applications/programmes/ |
| IC GTR | https://geotec-afrique-labo.github.io/applications/icgtr/ |
| Essais sur granulats | https://geotec-afrique-labo.github.io/applications/granulats/ |
| Essais mécaniques | https://geotec-afrique-labo.github.io/applications/mecaniques/ |
| Essais in situ | https://geotec-afrique-labo.github.io/applications/insitu/ |
| PressLab — compression, traction et fendage | https://geotec-afrique-labo.github.io/applications/rc/ |
| Registre compression béton | https://geotec-afrique-labo.github.io/applications/registrebeton/ |
| Suivi béton | https://geotec-afrique-labo.github.io/applications/suivibeton/ |
| Réception des échantillons | https://geotec-afrique-labo.github.io/applications/reception/ |
| Suivi des essais | https://geotec-afrique-labo.github.io/applications/suiviessais/ |
| Gestion du matériel | https://geotec-afrique-labo.github.io/applications/materiel/ |
| Métrologie | https://geotec-afrique-labo.github.io/applications/metrologie/ |
| Affaires et facturation | https://geotec-afrique-labo.github.io/applications/facturation/ |

## Installer l’icône

- **Ordinateur (Chrome ou Edge)** : ouvrez l’adresse, puis cliquez sur l’icône « Installer » à droite de la barre d’adresse.
- **Tablette ou téléphone Android (Chrome)** : ouvrez l’adresse, puis menu ⋮ > **Ajouter à l’écran d’accueil** > **Installer**.
- **iPad ou iPhone (Safari)** : ouvrez l’adresse, puis Partager > **Sur l’écran d’accueil**.

## Mises à jour

- **Nouvelle version d’une application**, publiée sur le même déploiement : rien à changer ici.
- **Lien diffusé par erreur** :
  1. créez un nouveau déploiement de l’application ;
  2. archivez l’ancien, qui ne marchera plus ;
  3. modifiez seulement `url` dans `<module>/application.js`, sur GitHub et dans `Lanceur_tablettes_PWA\applications.js`.

  Les appareils déjà installés suivent sans réinstallation.
