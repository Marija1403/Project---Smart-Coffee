# SmartCoffee

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

# SmartCoffee

## Project goal

SmartCoffee is a small Angular demo app that lets users browse coffee products, add items to a cart, and go through a simple order flow. It's intended as a coursework/submission project that demonstrates component-based UI, services for state management, and basic testing.

## Features

- Browse a list of coffees with details
- Add and remove items from a cart
- View order summary and order history
- Simple toast notifications for actions

## Tech stack

- Angular 21
- TypeScript
- Vitest for unit tests (configured via Angular tooling)

## Project structure

- `src/app` — main application code
	- `coffee-list/` — coffee listing component
	- `coffee-detail/` — coffee detail view
	- `order-summary/`, `order-history/`, `payment/` — order workflow components
	- `services/` — `coffee.service.ts`, `cart.service.ts`, `order.service.ts`
- `src/main.ts`, `src/index.html`, `src/styles.css` — app bootstrap and global styles
- `README.md` — this file

## Install & run

From the project root:

```bash
npm install
npm start
```

Then open http://localhost:4200 in your browser.

If `ng` CLI is needed globally you can install it with:

```bash
npm install -g @angular/cli
```

## Tests

Run unit tests:

```bash
npm test
```

If you have an e2e setup, run:

```bash
npm run e2e
```

## How to submit to GitHub

Create a new repository on your personal GitHub account, then from this project root run:

```bash
git init
git add .
git commit -m "Initial commit: SmartCoffee"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `REPO_NAME` with your GitHub username and chosen repo name. Include the repository link when you submit the project.

## Usage

Open the app, select coffees from the list, view details, add to cart, and proceed to order summary. The project uses in-memory/mock data (no external API) unless configured otherwise.

## Author & License

Author: Your Name

License: MIT

---

If you'd like, I can also commit this change and walk you through creating the GitHub repo and pushing (requires your authentication). 
