# TradeTrellis

**Practice the market. Build your portfolio.**

TradeTrellis is an educational paper-trading project. It connects account
authentication, a stock watchlist, simulated buy and sell orders, and
account-specific holdings, positions, and order history in one full-stack
workflow.

> TradeTrellis is not a brokerage or investment service. It does not route real
> orders, accept deposits, provide live market data, or give financial advice.

## What makes it different

- **A working trade flow, not only a static dashboard:** simulated orders are
  saved and update the portfolio.
- **Account-level data ownership:** holdings, positions, and orders are scoped
  to the signed-in user.
- **Portfolio rules:** buys recalculate weighted-average cost; sells cannot
  exceed the owned quantity and fully sold holdings are removed.
- **Secure account flow:** password hashing, throttled login attempts,
  credentialed CORS, and an HTTP-only JWT cookie.
- **Three distinct apps:** a landing and account app, a portfolio dashboard,
  and an Express API.

## Project structure

```text
backend/     Express API, authentication, and MongoDB models
dashboard/   React trading workspace and portfolio dashboard
frontend/    React landing pages, signup, and login
```

## Technology and dependencies

| Area | Main dependencies |
| --- | --- |
| Landing and account app | React, React Router, Axios, Create React App (`react-scripts`), Bootstrap CSS and Font Awesome via CDN |
| Dashboard | React, React Router, Axios, Material UI, Chart.js, `react-chartjs-2`, Create React App |
| API | Node.js, Express, Mongoose, MongoDB, Passport, `passport-local-mongoose`, `jsonwebtoken`, `cookie-parser`, `cors`, `dotenv` |
| Backend development | Nodemon |

Each app has its own `package.json` and lockfile, so install dependencies from
each app directory.

## Prerequisites

- Node.js 20.19 or newer
- npm
- A MongoDB database (local MongoDB or MongoDB Atlas)

## Run locally on Windows

Open three PowerShell terminals from the project root.

### 1. Configure and start the API

```powershell
cd .\backend
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

Edit `backend/.env` and set `MONGODB_URI` and a unique, randomly generated
`JWT_SECRET`. To generate a secret locally:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Keep the generated value in `.env`; do not commit it or paste it into chat.
Then start the API:

```powershell
npm install
npm start
```

The API listens on `http://localhost:3002` by default. Its allowed frontend
origins default to ports 3000 and 3001.

### 2. Start the dashboard

In a second terminal:

```powershell
cd .\dashboard
npm install
$env:PORT = "3000"
npm start
```

### 3. Start the landing and account app

In a third terminal:

```powershell
cd .\frontend
npm install
$env:PORT = "3001"
$env:REACT_APP_API_URL = "http://localhost:3002"
$env:REACT_APP_DASHBOARD_URL = "http://localhost:3000"
npm start
```

Open `http://localhost:3001`, create an account, and the app redirects to the
dashboard on port 3000. Existing accounts can sign in from the Login page.
Override `REACT_APP_API_URL` or `REACT_APP_DASHBOARD_URL` if you use different
addresses.

## API overview

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/signup` | Create an account and start a session |
| `POST` | `/api/auth/login` | Sign in |
| `GET` | `/api/auth/me` | Check the current session |
| `POST` | `/api/auth/logout` | Clear the session cookie |
| `GET` | `/allHoldings` | Read the signed-in user's holdings |
| `GET` | `/allPositions` | Read the signed-in user's positions |
| `POST` | `/newOrder` | Submit a simulated `BUY` or `SELL` order |
| `GET` | `/allOrders` | Read the signed-in user's order history |

Portfolio endpoints require the authentication cookie. Each portfolio record
stores its owning user's ID.

### Existing demo records

Older records without a `userId` are retained but hidden from account queries.
To assign those legacy records to one existing account, set
`LEGACY_PORTFOLIO_OWNER_EMAIL` in `backend/.env` before starting the API. The
one-time migration assigns unowned holdings, positions, and orders to that
account. Leave the variable unset if no migration is needed.

## Build for production

Create frontend bundles from their own directories:

```powershell
cd .\frontend
npm run build

cd ..\dashboard
npm run build
```

The backend is a Node.js service and starts with `npm start`; it does not have a
separate compile step.

## Challenges and lessons from building it

- **Incomplete MongoDB documents:** model files must import the named schema
  export correctly; otherwise seeded records can appear to contain only
  MongoDB metadata.
- **Separate package installations:** the landing app, dashboard, and backend
  have independent dependencies. A dependency installed for one app is not
  automatically available to another.
- **Authentication package exports:** `passport-local-mongoose` v9 exposes its
  plugin as a default export when loaded through CommonJS.
- **Cookie authentication across ports:** the API needs credentialed CORS and
  frontend requests must include credentials. `JWT_SECRET` must be configured
  before authentication endpoints can issue or verify sessions.
- **Portfolio isolation:** authenticating requests alone is not enough;
  queries and writes also need to use the authenticated user's ID.
- **App port collisions:** the landing app and dashboard are separate React
  apps, so they need distinct ports and the signup redirect must target the
  dashboard URL.

## Security and project status

Never commit `.env` files or real secrets. The root `.gitignore` excludes local
environment files, dependency folders, and build outputs.

The backend dependency audit is clean. The frontend install reports advisories
in the Create React App dependency tree; review them before deploying and avoid
blind `npm audit fix --force` upgrades.

TradeTrellis is a student learning project and is not affiliated with any
brokerage or financial institution. The name has not been legally trademark
cleared.
