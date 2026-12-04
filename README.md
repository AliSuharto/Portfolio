# Portfolio Ali Rueff Suharto

Ouvrir index.html dans un navigateur récent. Aucun serveur, npm ou build nécessaire. Les polices Google nécessitent Internet ; les polices de secours fonctionnent hors ligne.

## Personnalisation
- data/projects.js : renseigner siteConfig.github et linkedin avec les URL réelles. Les liens Code et Démo restent cachés tant que les champs code/demo sont vides.
- Ajouter les captures dans assets/img/ puis renseigner images : [{src:'assets/img/nom.png',alt:['Description française','English description']}]. Ne publier que des captures autorisées, sans données personnelles.
- Déposer le vrai CV dans assets/cv/CV.pdf et passer cvAvailable à true dans siteConfig.
- Compléter les technologies et résultats signalés [à compléter] dans les deux langues, uniquement avec des données vérifiées.
- Le formulaire utilise mailto par défaut : il ouvre le logiciel de messagerie, sans envoyer automatiquement. Pour Formspree, créer un formulaire et mettre son URL réelle dans formEndpoint (exemple de format https://formspree.io/f/VOTRE_ID). Tester l'envoi depuis le site hébergé.
- Ajouter og:url et og:image dans index.html lorsque l'adresse publique et une image réelle sont disponibles.
- Ajouter un projet dans le tableau projects en reprenant la structure d'un objet existant. type : pro ou academic ; categories : web, systems, iot. La frise reprend les deux premières expériences ; les compteurs décrivent le profil fourni et doivent être mis à jour si celui-ci évolue.

## GitHub Pages
1. Créer un dépôt public sur GitHub et importer le contenu du dossier portfolio-ali (index.html à la racine).
2. Settings > Pages > Build and deployment > Deploy from a branch.
3. Choisir main et / (root), puis Save.
4. Ouvrir l'URL publiée indiquée dans Pages.

## Netlify
1. Se connecter à Netlify et choisir le déploiement manuel (Netlify Drop).
2. Glisser le dossier portfolio-ali décompressé contenant index.html.
3. Ouvrir l'adresse attribuée. Aucun build ni commande de compilation.

## Vérifications avant publication
Tester clavier, filtres, modale (Tab et Échap), mobile, langues, thème, CV, liens et formulaire. Les informations du profil sont celles fournies ; aucun CV ou screenshot fictif n'est inclus.



shift + alt + F
