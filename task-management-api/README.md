# Task Management API

A simple Task Management API built with Next.js, Prisma, and PostgreSQL for learning backend development.

## Features

- User authentication (register/login with JWT)
- CRUD operations for tasks
- Category management
- Task filtering by category and status

## API Endpoints

### Authentication

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com", 
  "password": "password123"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Tasks

#### Get All Tasks (with optional filtering)
```
GET /api/tasks
GET /api/tasks?category=categoryId
GET /api/tasks?status=TODO
GET /api/tasks?category=categoryId&status=DONE
Authorization: Bearer <jwt_token>
```

#### Create Task
```
POST /api/tasks
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the task management API",
  "status": "TODO",
  "categoryId": "optional_category_id"
}
```

#### Update Task
```
PUT /api/tasks?id=taskId
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "Updated title",
  "status": "IN_PROGRESS"
}
```

#### Delete Task
```
DELETE /api/tasks?id=taskId
Authorization: Bearer <jwt_token>
```

### Categories

#### Get All Categories
```
GET /api/categories
```

#### Create Category
```
POST /api/categories
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "category": "TASK"
}
```

## Project Structure

```
task-management-api/
├── app/
│   └── (api)/
│       ├── auth/
│       │   ├── login/route.ts
│       │   └── register/route.ts
│       ├── tasks/route.ts
│       └── categories/route.ts
├── middlewares/
│   ├── middleware.ts (JWT authentication)
│   └── validation.ts (Zod schemas)
├── lib/
│   └── prisma.ts (Prisma client)
└── prisma/
    └── schema.prisma (Database schema)
```

## Setup

1. Install dependencies: `npm install`
2. Set up database: `npx prisma migrate dev`
3. Start development server: `npm run dev`

## Learning Objectives

- ✅ Prisma and PostgreSQL database operations
- ✅ JWT authentication and middleware
- ✅ CRUD operations for tasks and categories
- ✅ Input validation with Zod
- ✅ Modular code structure
- ✅ Error handling
