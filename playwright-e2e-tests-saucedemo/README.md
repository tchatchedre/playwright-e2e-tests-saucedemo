# Projet QA - Automatisation de tests avec Playwright

## Présentation

Ce projet est un exemple d'automatisation de tests end-to-end réalisé avec **Playwright** et **TypeScript**.

L'objectif est de tester les principales fonctionnalités d'un site e-commerce de démonstration : connexion, ajout au panier et parcours d'achat.

Application testée : https://www.saucedemo.com

## Objectifs QA

- Automatiser des scénarios fonctionnels critiques
- Vérifier le bon comportement d'un parcours utilisateur
- Structurer les tests avec le Page Object Model
- Générer un rapport HTML exploitable
- Utiliser des assertions claires et maintenables

## Fonctionnalités testées

- Connexion avec identifiants valides
- Message d'erreur en cas de connexion invalide
- Ajout d'un produit au panier
- Vérification du contenu du panier
- Finalisation d'une commande

## Technologies utilisées

- Playwright
- TypeScript
- Node.js
- Page Object Model
- HTML Report
- Trace Viewer
- GitHub Actions

## Structure du projet

```txt
playwright-e2e-tests-saucedemo/
├── tests/
│   ├── login.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
├── pages/
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── .github/workflows/playwright.yml
├── playwright.config.ts
├── package.json
├── README.md
└── .gitignore
```

## Installation

```bash
npm install
npx playwright install
```

## Lancer les tests

```bash
npm test
```

## Lancer les tests en mode visible

```bash
npm run test:headed
```

## Ouvrir le rapport HTML

```bash
npm run test:report
```

## Exemple de scénario automatisé

```ts
test('Parcours d’achat complet jusqu’à la confirmation', async ({ page }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await inventoryPage.addBackpackToCart();
  await inventoryPage.goToCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomerInformation();
  await checkoutPage.finishOrder();
  await checkoutPage.expectOrderConfirmation();
});
```

## Compétences QA démontrées

- Tests end-to-end
- Tests fonctionnels automatisés
- Assertions
- Page Object Model
- Rapport de test
- Analyse de parcours utilisateur
- Préparation d'un projet publiable sur GitHub
- Exécution automatique des tests avec GitHub Actions

## Auteur

Projet réalisé dans le cadre de mon portfolio QA / Testeuse logiciel.
