# Hands-On: NestJS Middleware, Guards, Interceptors, Pipes & Filters

## Overview

Create an independent NestJS Task Manager API from scratch.

Required routes:

- `GET /tasks`
- `GET /tasks/:id`
- `POST /tasks`
- `DELETE /tasks/:id`

## Setup

- Create a NestJS project named `task-manager-api`.
- Start the project.
- Verify the default route works.
- Generate a `tasks` module, controller, and service.

## Task Interface & Static Data

Create a `Task` interface (e.g., `src/tasks/interfaces/task.interface.ts`):

```typescript
export interface Task {
  id: string;
  title: string;
  completed: boolean;
}
```

Initialize the tasks array in memory with static seed data (e.g., inside `TasksService` or `src/tasks/data/tasks.data.ts`) using valid UUIDs:

```typescript
import { Task } from '../interfaces/task.interface';

export const INITIAL_TASKS: Task[] = [
  {
    id: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
    title: 'Setup NestJS project',
    completed: true,
  },
  {
    id: '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d',
    title: 'Implement LoggingMiddleware',
    completed: false,
  },
  {
    id: '6ec0bd7f-11c0-43da-975e-2a8ad9ebae0b',
    title: 'Add ApiKeyGuard and ParseIdPipe',
    completed: false,
  },
];
```

## Task API

- Store tasks in memory using `Task[]` initialized with `INITIAL_TASKS`.
- `GET /tasks`: return all tasks.
- `GET /tasks/:id`: return one task or throw `NotFoundException`.
- `POST /tasks`: create a task with a unique UUID (e.g., `crypto.randomUUID()`) and `completed = false`.
- `DELETE /tasks/:id`: remove and return the task.

## Exercise 1: Middleware

- Generate `LoggingMiddleware`.
- Log request method, URL, and execution time.
- Apply it to all routes.

## Exercise 2: Guard

- Generate `ApiKeyGuard`.
- Read the `x-api-key` header.
- Allow only `secret-123`.
- Apply it to `POST /tasks` and `DELETE /tasks/:id`.
- Verify missing/wrong key returns `403`.


## Exercise 3: Pipe

- Generate `ParseIdPipe`.
- Validate UUID values.
- Invalid UUID: throw `BadRequestException` with `"Invalid UUID format"`.
- Apply it to `GET /tasks/:id` and `DELETE /tasks/:id`.
- Verify `abc` returns `400`, while a valid ID like `1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed` returns `200`.