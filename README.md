# Backend API (TypeScript)

A scalable and modular **RESTful API** built with **Node.js, Express, and TypeScript**. This backend provides a structured architecture for building maintainable APIs, supporting environment configuration, modular routing, controllers, and database integration.

The project follows best practices for **clean architecture, scalability, and maintainability**, making it suitable for real-world production applications.

---

## Project Description

This API provides backend services for managing application data through RESTful endpoints. The architecture separates concerns into **routes, controllers, and models**, allowing the application to remain organized and easy to maintain as it grows.

Typical features include:

- RESTful API architecture
- Environment-based configuration
- Modular project structure
- TypeScript static typing
- Database integration (e.g., MongoDB)
- Scalable backend architecture

---

## Tech Stack

| Technology | Purpose |
|------------|--------|
| Node.js | JavaScript runtime |
| Express.js | Web framework |
| TypeScript | Static typing for JavaScript |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM |
| dotenv | Environment variable management |
| ts-node-dev / nodemon | Development server with hot reload |
| TypeScript Compiler (tsc) | Compile TypeScript into JavaScript |

---

## Prerequisites

Ensure the following tools are installed:

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas)
- **Git**

Verify installation:

```bash
node -v
npm -v
git clone https://github.com/Nuel-dev-oi/simple-backend-crud-api.git
cd simple-backend-crud-api
npm install
```
Configure your environment

- PORT=5000
- URI_DB=mongodb://localhost:27017/mydatabase

## Running the Application
```bash
npm run dev
```
- The sever runs at: http://localhost:5000

## Buiding the Application
```bash
npm run build
```

