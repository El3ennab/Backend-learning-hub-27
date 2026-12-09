# Hands-On: NestJS Middleware, Guards, Interceptors, Pipes & Filters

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