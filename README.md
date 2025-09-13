# Module Federation POC (React 18) — Host + Remote

This is a minimal, **working** setup showing:

- A **Remote** app (`shared-components`) exposing a React component via **Module Federation**.
- A **Host** app (`website-a`) that **lazy-loads** that component at runtime.
- Proper React 18 setup using `createRoot`.
- Correct sharing config: `singleton: true`, `requiredVersion: "18.2.0"`, `eager: false`.

---

## Prereqs

- Node 18+ recommended

## Run Locally

### 1) Open both components root folder in terminal and install the required package json modules

```bash
npm install
```

### 2) Serve (shared-component) go to the terminal where shared-component path is open

```bash
cd shared-components
npm run build
```

### 3) Once the build is done, Go to the dist folder and serve the application

```bash
cd dist
npx serve -l 5000
```

if you don't have serve package... install it globally by using following commands

```bash
npm install -g serve
```

### 4) After serving the shared-components, Go to the Host (website-a), See sharedComponents in webpack.config.js

See if the URL matches your served url for example (sharedComponents@http://192.168.1.16:5000/remoteEntry.js) - url may change based on your network, Please ensure if the hosted URL and you webpack configured url matches or not.
To verify if the shared component is served properly or not go to that url.

### 4) Host (website-a) go to the terminal where Host path is open

```bash
npm start
```
