Application de Gestion de Location de Voitures
React + Redux Toolkit

-Description du projet
Ce projet est une application web développée avec React et Redux Toolkit qui permet de gérer la location de voitures.
L’objectif principal est de montrer comment utiliser Redux Toolkit pour gérer l’état global d’une application React.

-Objectifs pédagogiques

-Comprendre la gestion de l’état global avec Redux Toolkit
-Utiliser les slices, reducers et actions
-Manipuler les données partagées entre plusieurs composants
-Appliquer une structure de projet claire et simple
-Mettre en pratique un scénario réel (location de voitures)

-Structure du projet
src/
│
|── store.js            # Configuration du store Redux
│
│── features/
│   └── carsSlice.js
|   └── clientsSlice.js # Slice Redux des clients
│
│── components/
│   ├── ClientsList.js    # Liste et sélection des clients
│   └── CarsList.js       # Liste des voitures (louer / retourner)
│
│── App.js              # Composant principal
│── index.js              # Point d’entrée de l’application
