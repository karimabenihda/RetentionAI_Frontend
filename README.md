# Frontend RetentionAI – Next.js

## 🎯 Objectif

Le frontend **RetentionAI** est une application web développée avec **Next.js (App Router)** permettant aux utilisateurs RH de :

* 🔐 Se connecter / s’authentifier
* 🧑‍💼 Saisir un profil employé
* 📊 Obtenir un risque de départ (attrition)
* 🤖 Visualiser automatiquement un plan de rétention personnalisé

Il consomme l’API sécurisée FastAPI exposée par le backend RetentionAI.

---

## 🧱 Architecture du projet

```
Frontend_RetentionAI_Nextjs/
├── public/
│   └── images/
│       ├── hero-illustration.jpg
│       └── logo.png
│
├── src/
│   └── app/
│       ├── auth/
│       │   ├── login/
│       │   │   └── page.js
│       │   └── register/
│       │       └── page.js
│       │
│       ├── retention/
│       │   └── page.js
│       │
│       ├── globals.css
│       ├── layout.js
│       └── page.js
│
├── package.json
├── next.config.mjs
└── postcss.config.mjs
```

---

## 🧭 Parcours utilisateur

### 1️⃣ Authentification

* Page `/auth/login`
* Page `/auth/register`
* Envoi des identifiants au backend (`POST /login`)
* Réception du token JWT (cookie HttpOnly ou localStorage)

### 2️⃣ Accès sécurisé

* La page `/retention` est **protégée**
* Redirection automatique vers `/auth/login` si non authentifié

### 3️⃣ Analyse RH

* Saisie des informations employé
* Appel à l’API `/predict`
* Affichage du :

  * Risque de départ
  * Probabilité

### 4️⃣ Plan de rétention

* Si risque élevé → appel à `/generate-retention-plan`
* Affichage dynamique des recommandations RH

---

## 🔐 Sécurité

* Authentification JWT
* Token stocké :

  * soit en **cookie HttpOnly** (recommandé)
  * soit en **localStorage** (mode test)
* Envoi automatique du token via Axios (`Authorization: Bearer <token>`)

---

## ⚙️ Technologies utilisées

* **Next.js 13+ (App Router)**
* **React**
* **Axios**
* **Tailwind CSS**
* **JWT Authentication**

---

## 🚀 Lancer le projet

```bash
npm install
npm run dev
```

Application disponible sur :

```
http://localhost:3000
```

---

## 📌 Bonnes pratiques

* Séparation claire des routes publiques / privées
* Gestion centralisée des appels API
* UX simple orientée métier RH

---

## 📈 Évolutions possibles

* Middleware Next.js pour la protection des routes
* Dashboard RH avec statistiques
* Gestion des rôles (Admin / RH)
