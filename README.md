# Express CRUD API

A simple REST API built with Express.js and Prisma ORM for managing posts.

## Features

- CRUD endpoints for posts
- Prisma + MySQL/MariaDB support
- Request validation with Zod
- Development server with Nodemon

## Requirements

Before you begin, make sure you have installed:

- Node.js 18 or higher
- npm
- MySQL or MariaDB server

## Clone and install

```bash
git clone <repository-url>
cd express-crud
npm install
```

## Environment configuration

Create a `.env` file in the project root and add your database connection string:

```env
DATABASE_URL="mysql://<username>:<password>@localhost:3306/<database_name>"
```

Example:

```env
DATABASE_URL="mysql://root:password@localhost:3306/express_crud"
```

Make sure the database already exists in MySQL before running Prisma migrations.

## Database setup

Generate the Prisma client and apply the migration:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

## Run the project

Start the development server:

```bash
npm run dev
```

The server will run on:

```text
http://localhost:3000
```

## API endpoints

### Get all posts

```http
GET /api/posts
```

### Create a post

```http
POST /api/posts
Content-Type: application/json
```

Body example:

```json
{
  "title": "My first post",
  "author_name": "John Doe",
  "content": "Hello from Express CRUD",
  "published": false
}
```

### Update a post

```http
PUT /api/posts/:id
Content-Type: application/json
```

### Delete a post

```http
DELETE /api/posts/:id
```

## Project structure

```text
src/
  controllers/     # Request handlers
  helpers/         # Prisma and validation helpers
  routes/          # API route definitions
prisma/
  schema.prisma    # Prisma schema
  migrations/      # Database migrations
```

## Notes

- The default Prisma model is `Post` and maps to the `posts` table.
- If you change the schema, run:

```bash
npx prisma migrate dev
```
