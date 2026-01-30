# Boiler Plate Code for Express with MongoDB, dotenv, Typescript

1. `touch server.ts`
1. `npm init -y`  
  Create `package.json` with scripts for `server.ts`
1. `npm i express mongodb dotenv`
1. `npm install -D typescript @types/express @types/node ts-node nodemon`  
  Install TypeScript and types for express and node
1. Add `"dev": "nodemon server.js"` to `package.json` `"scripts"`. Will change in step 13 to match outDir of `tsconfig.json`  
```
  "scripts": {
    ...
    "dev": "nodemon server.js"
  }
```
6. Add `"type": "module"` to `package.json`
6. `touch .env .gitignore`
6. Add to `.env` the variables for  `PORT` and `MONGO_URI`
6. Add `node_modules/` and `.env` to `.gitignore`  
  So you don't push these to GitHub
6. Add to `server.ts` imports, setups, middleware, routes, global middleware, listener
6. `tsc --init`
  Create `tsconfig.json`
6. Change the following in `tsconfig.json`:
```
  "compilerOptions": {
    ...
    "rootDir": "./",
    "outDir": "./dist",
    ...
  }
```
13. Add to `.gitignore` the outDir `dist/`
13. Change the `"dev"` script in `package.json` to match the outDir `server.js` path
```
  "scripts": {
    ...
    "dev": "nodemon ./dist/server.js"
  }
```
15. Create `db/conn.ts`
15. Create routes and controllers for routes

## Running the server
- `npx tsc` to compile.  
  `npx tsc --watch` to watch for changes to files and compile as you go.
- `npm run dev` to start the server

## For other people cloning and running the server
1. `npm i express mongodb dotenv`
1. `npm install -D typescript @types/express @types/node ts-node nodemon`