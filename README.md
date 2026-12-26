# Assignment 2 - Web Application Architecture with Express

- **Full name:** Balakhazy Askar
- **Group:** SE-2532
- **Student ID:** 251764 (last digit: 4)
- **Variant:** 4 - Products (`/api/products`)

A products JSON API built with Express 5 in an MVC structure. Data is stored in `data/products.json`.

## Install and run

```bash
npm install     # installs Express
npm start       # runs the server on http://localhost:3000 (or process.env.PORT)
npm run dev     # runs the server with auto-restart (node --watch)
```

## Product fields

| Field | Rule |
|-------|------|
| name | non-empty string |
| category | non-empty string |
| price | number, >= 0 |
| inStock | boolean |

The server sets `id`, `createdAt` and `updatedAt` itself.

## Endpoints

| Method | Path | Action | Example |
|--------|------|--------|---------|
| GET | `/` | API info | `curl http://localhost:3000/` |
| GET | `/api/products` | List products, optional `?category=` filter | `curl "http://localhost:3000/api/products?category=electronics"` |
| GET | `/api/products/:id` | Get one product | `curl http://localhost:3000/api/products/<id>` |
| POST | `/api/products` | Create a product | `curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d '{"name":"Desk Lamp","category":"Home","price":25,"inStock":true}'` |
| PUT | `/api/products/:id` | Replace a product | `curl -X PUT http://localhost:3000/api/products/<id> -H "Content-Type: application/json" -d '{"name":"Desk Lamp Pro","category":"Home","price":35,"inStock":false}'` |
| PATCH | `/api/products/:id` | Update only the sent fields | `curl -X PATCH http://localhost:3000/api/products/<id> -H "Content-Type: application/json" -d '{"price":30}'` |
| DELETE | `/api/products/:id` | Delete a product | `curl -X DELETE http://localhost:3000/api/products/<id>` |

An unsupported method on a known path returns `405` with an `Allow` header. Any other path returns `404`.

## Project structure

- `src/app.js` - creates the app and registers middleware and routes
- `src/server.js` - reads `PORT` and starts the app
- `src/routes/` - connects method and path to middleware and controllers
- `src/controllers/` - reads the request, calls the model, sends the response
- `src/models/` - validation rules and work with the JSON file
- `src/middleware/` - request ID, logger, validation, 405, 404, error handler
- `src/utils/` - `HttpError` class

## Architecture

Every request first gets an ID, is registered by the logger and has its JSON body parsed by `express.json()`. The router then matches the method and path, and for POST, PUT and PATCH runs the validation middleware with the rules from the model. The controller reads `req`, calls the model and sends the JSON response, while only the model reads and writes the file. Unknown paths reach the not-found middleware, and every error ends up in one error handler.

## What Express replaced

1. **Routing:** the `matchPath` function and method tables became `express.Router()` and `router.route()`.
2. **Route parameters:** cutting the `id` out of the path by hand became `req.params.id`.
3. **Query parameters:** `new URL()` and `searchParams` became `req.query`.
4. **Body parsing:** reading the stream chunk by chunk and `JSON.parse` became `express.json()`.
5. **Responses:** `res.writeHead()` and `res.end(JSON.stringify())` became `res.status().json()`.
6. **Async errors:** the `try/catch` around every request is not needed, because Express 5 passes errors to the error handler.

## AI usage statement
AI(Gemini) was used to explain the assignment requirements, identify errors in my code,
and check its compliance with the assessment criteria
