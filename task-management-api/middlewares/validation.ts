import * as z from "zod";

export const registerSchema = z.object({
    name: z.string().min(1, 'Name is required').max(50, 'Name too long'),
    email: z.email('Invalid email format'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const loginSchema = z.object({
    email: z.email('Invalid email format'),
    password: z.string().min(1, 'Password is required')
});

export const taskSchema = z.object({
    title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
    description: z.string().optional(),
    Priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT', 'UNASSIGNED']),
    status: z.enum(['TODO', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).default('TODO'),
    categoryId: z.string().optional(),
});

export const updateTaskSchema = z.object({
    title: z.string().min(1, 'Title is required').max(100, 'Title too long').optional(),
    description: z.string().optional(),
    Priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT', 'UNASSIGNED']),
    status: z.enum(['TODO', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
    categoryId: z.string().optional(),
});

export const createCategorySchema = z.object({
    category: z.enum(['TASK', 'SUBTASK', 'WORK']).default('TASK'),
});

