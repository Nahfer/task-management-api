# Task Management API

A simple task management API built with Next.js, TypeScript, and PostgreSQL.

## Features

- User authentication (JWT + bcrypt)
- CRUD operations for tasks
- Task categories and priority levels
- Input validation with Zod

## Tech Stack

- Next.js 15.4.5
- TypeScript
- PostgreSQL + Prisma
- JWT Authentication

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   cd task-management-api && npm install
   ```

2. **Setup environment**
   Create `.env` in `task-management-api/`:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/task_management"
   JWT_SECRET="your-secret-key"
   ```

3. **Setup database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Tasks (requires auth token)
- `GET /api/task` - Get all tasks
- `POST /api/task` - Create task
- `PUT /api/task?id=<id>` - Update task
- `DELETE /api/task?id=<id>` - Delete task

### Categories
- `GET /api/category` - Get all categories
- `POST /api/category` - Create category

## Example Usage

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Create task (use token from login)
curl -X POST http://localhost:3000/api/task \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{"title":"My task","Priority":"HIGH","status":"TODO"}'
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
