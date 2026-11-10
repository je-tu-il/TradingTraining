# Time Travel Investing Simulator 🕰️📈

Simulateur de trading historique immersif. Voyagez dans le passé, lisez la presse du dimanche, et investissez comme si vous y étiez.

## Démarrage rapide

### 1. Installation des dépendances Node.js
```bash
npm install
```

### 2. Téléchargement des données historiques (REQUIS)

Les données des 100 actifs doivent être téléchargées en amont :

```bash
# Installer les dépendances Python
pip install yfinance pandas

# Télécharger tous les actifs (prend ~3-5 minutes)
python scripts/fetch_data.py

# Test rapide avec 5 actifs
python scripts/fetch_data.py --test

# Actifs spécifiques
python scripts/fetch_data.py --tickers AAPL,MSFT,SPY,BTC-USD
```

Cela crée les fichiers JSON dans `/public/data/stocks/` (~3-4 MB total).

### 3. Configuration Firebase (Optionnel - pour le leaderboard)

```bash
# Copier le fichier d'exemple
cp .env.local.example .env.local

# Éditer avec vos clés Firebase
nano .env.local
```

Pour créer un projet Firebase gratuit :
1. Allez sur [console.firebase.google.com](https://console.firebase.google.com)
2. Créez un projet (plan Spark = gratuit)
3. Activez Firestore Database
4. Copiez les clés dans `.env.local`

### 4. Lancer l'application
```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

---

## Architecture

```
src/
├── app/               # Pages Next.js (App Router)
│   ├── page.tsx       # Accueil (sélection mode & capital)
│   ├── desk/          # Le bureau interactif
│   └── results/       # Bilan et résultats
├── components/
│   ├── desk/          # Bureau, journaux, ordinateur
│   ├── trading/       # Terminal de trading
│   ├── charts/        # Graphiques Recharts
│   └── results/       # Dashboard résultats & skill score
├── data/
│   ├── assets.ts      # 100 actifs avec métadonnées FR
│   ├── crisisLevels.ts # 25 scénarios de crise
│   ├── newsTemplates.ts # Contenu journaux fictifs
│   └── benchmarks.ts  # Références traders
├── store/
│   └── gameStore.ts   # État global Zustand (persisté localStorage)
├── lib/
│   ├── dateUtils.ts   # Calendrier boursier, jours fériés US
│   ├── stockUtils.ts  # Calculs P&L, Skill Score
│   └── skillScore.ts  # Algorithme de scoring
└── hooks/
    └── useStockData.ts # Chargement lazy des données par actif
public/
└── data/
    └── stocks/        # AAPL.json, MSFT.json... (généré par fetch_data.py)
scripts/
└── fetch_data.py      # Script Python de téléchargement
```

## Les 100 actifs disponibles

| Catégorie | Nombre | Exemples |
|-----------|--------|---------|
| Actions US | 40 | AAPL, TSLA, NVDA, JPM... |
| Actions EU | 20 | LVMH, ASML, Total, SAP... |
| Indices/ETFs | 15 | SPY, QQQ, GLD, ARKK... |
| Crypto | 10 | BTC, ETH, SOL, BNB... |
| Matières premières | 10 | Or, Pétrole, Blé, Café... |
| Actions Asiatiques | 5 | BABA, TSM, NIO... |

## Les 25 Niveaux de Crise

De la crise grecque de 2010 au boom de l'IA de 2023, chaque niveau vous plonge dans une semaine historique critique. Les niveaux se débloquent progressivement.

## Système de Score

Le **Skill Score** (0-100) compare votre performance à :
- 📊 S&P 500 (benchmark standard)
- 🏆 Warren Buffett (rendement annuel ~20%)
- 💎 Meilleur Hedge Fund (top 10%)

| Score | Rang |
|-------|------|
| 90-100 | Niveau Warren Buffett 🏆 |
| 75-89 | Hedge Fund Elite |
| 60-74 | Pro Wall Street |
| 45-59 | Investisseur Avisé |
| 30-44 | Débutant Prometteur |
| 0-29 | Apprenti Trader |

## Stack Technique

- **Next.js 14** (App Router)
- **Tailwind CSS** — Design system personnalisé
- **Framer Motion** — Animations & journaux draggables
- **Zustand** — État global persisté en localStorage
- **Recharts** — Graphiques de performance
- **Firebase Firestore** — Leaderboard (optionnel)
- **SWR** — Chargement lazy des données actifs
- **date-fns** — Manipulation de dates
- **yfinance** (Python) — Téléchargement données historiques

---

> ⚠️ **Avertissement** : Ce simulateur est uniquement à des fins éducatives. Les journaux sont fictifs mais basés sur des événements réels. Aucune donnée de ce simulateur ne constitue un conseil en investissement.

---

## 🔍 Validation & Tests Effectués

| Test | Résultat | Notes |
|---|---|---|
| `npm run build` | ✅ Validé | Compilation Next.js 14 et 6 routes générées sans erreur |
| Données historiques | ✅ Disponibles | Données dans `public/data/stocks/` prêtes à l'emploi |

---

## ⚠️ Retours Utilisateur & Axes d'Amélioration (Extrait de `Modif.txt`)

1. **Esthétique du fond d'écran** : Le wallpaper général du bureau mérite un design rétro / trading plus immersif et soigné.
2. **Latence lors de l'avancée temporelle** : L'attente lors du passage au jour/semaine suivante est perçue comme trop lente ; ajouter un indicateur de chargement / animation de téléportation fluide.
3. **Animation d'immersion PC** : Ajouter une transition visuelle de zoom / boot CRT lorsque l'utilisateur s'installe devant l'ordinateur virtuel.
4. **Explicabilité du Skill Score** :
   - Détailler précisément les causes d'un mauvais score (manque de diversification du panier d'actifs, position excessive sur un seul titre à fort drawdown).
   - Signaler si le joueur a ignoré une information critique évidente parue dans les journaux du dimanche.
5. **Vente à découvert (Shorting)** : Offrir la possibilité technique de prendre des positions vendeuses (Short) pour profiter des krachs de marché.

---

## 🤖 Guide de Reprise pour une IA

1. **Mécanique de Short (`src/stores/gameStore.ts`)** :
   - Ajouter un type de position `SHORT` dans le store de portefeuille.
   - Adapter le calcul de PnL : `(entryPrice - currentPrice) * quantity` au lieu de `(currentPrice - entryPrice) * quantity`.
2. **Explicabilité du Score (`src/lib/scoring.ts` & `/results`)** :
   - Créer une fonction de diagnostic analysant la variance des poids du portefeuille (Herfindahl-Hirschman Index) pour quantifier la diversification.
   - Comparer les dates d'articles de presse `articles.json` avec les mouvements d'achat pour détecter les signaux manqués.
3. **Animations Framer Motion (`src/components/Desk.tsx`)** :
   - Implémenter un effet de transition CRT / écran cathodique sur l'écran d'ordinateur.

