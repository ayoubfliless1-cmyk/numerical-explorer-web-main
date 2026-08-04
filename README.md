# Numerical Methods Explorer

An interactive web app for exploring and understanding classic **numerical analysis
methods** — root finding, linear systems and interpolation — with step-by-step
computation and visualization. The interface is in French
(*outil interactif pour explorer et comprendre les méthodes numériques*).

## Methods

**Root finding**
- Bisection
- Newton–Raphson
- Secant
- Regula Falsi (false position)

**Linear & non-linear systems**
- Gaussian elimination
- Newton's method for systems

**Interpolation**
- Lagrange interpolation

Each method has its own page where you enter a function or data, run the method, and
inspect the iterations and convergence.

## Tech stack

- **React 18** + **TypeScript**
- **Vite** (build tooling)
- **Tailwind CSS** + **shadcn/ui** (Radix UI components)
- **Recharts** (plots and convergence charts)
- **React Router** (per-method routing)

## Getting started

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:8080)
npm run dev

# Production build
npm run build
npm run preview
```

## Project structure

```
src/
├── pages/
│   ├── Index.tsx            Home / overview
│   ├── NotFound.tsx
│   └── methods/             One page per numerical method
│       ├── BisectionPage.tsx
│       ├── NewtonPage.tsx
│       ├── SecantPage.tsx
│       ├── RegulaFalsiPage.tsx
│       ├── GaussPage.tsx
│       ├── LagrangePage.tsx
│       └── NewtonSystemPage.tsx
├── components/              Layout, sidebar, UI components
├── lib/
│   ├── math.ts              Numerical method implementations
│   └── utils.ts
└── hooks/
```

## License

Released under the [MIT License](LICENSE).

---

Built by **Ayoub Fliless**.
