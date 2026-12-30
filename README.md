# teacher-api

## Website Address

https://adi-teacher-api.onrender.com/

## API Documentation

### Root API

| URL                                        | Method | Description               | Permissions | Parameters | Optional Parameters | Body | Headers | Returns              | Status Codes |
| ------------------------------------------ | ------ | ------------------------- | ----------- | ---------- | ------------------- | ---- | ------- | -------------------- | ------------ |
| [/](https://adi-teacher-api.onrender.com/) | GET    | Returns a welcome message | Public      | None       | None                | None | None    | "Hello Teacher API!" | 200: Success |

### Users API

| URL | Method | Description | Permissions | Parameters | Optional Parameters | Body | Headers | Returns | Status Codes |
|---|---|---|---|---|---|---|---|---|---|
| [/users/register](https://adi-teacher-api.onrender.com/users/register) | POST | Registers a new user | Public | None | None | name (min 2), email, password (6-72) | None | id, name, email, role | 201: Created, 409: Validation error or email already exists |
| [/users](https://adi-teacher-api.onrender.com/users) | GET | Retrieves all users, without passwords | Public | None | None | None | None | Array of users (name, email, role, createdAt) | 200: Success |

### Cakes API

| URL                                                          | Method | Description                     | Permissions | Parameters  | Optional Parameters | Body                                               | Headers | Returns               | Status Codes                         |
| ------------------------------------------------------------ | ------ | ------------------------------- | ----------- | ----------- | ------------------- | -------------------------------------------------- | ------- | --------------------- | ------------------------------------ |
| [/cakes](https://adi-teacher-api.onrender.com/cakes)         | GET    | Retrieves all cakes             | Public      | None        | None                | None                                               | None    | Array of cake objects | 200: Success                         |
| [/cakes/:id](https://adi-teacher-api.onrender.com/cakes/:id) | GET    | Retrieves a specific cake by ID | Public      | id (string) | None                | None                                               | None    | Cake object           | 200: Success, 404: Cake not found    |
| [/cakes](https://adi-teacher-api.onrender.com/cakes)         | POST   | Adds a new cake                 | Public      | None        | None                | Cake object (name, flavor, price, servings, image) | None    | Created cake object   | 201: Created, 400: Validation error  |
| [/cakes/:id](https://adi-teacher-api.onrender.com/cakes/:id) | PUT    | Updates an existing cake        | Public      | id (string) | None                | Partial cake object                                | None    | Updated cake object   | 200: Success, 404: Cake not found    |
| [/cakes/:id](https://adi-teacher-api.onrender.com/cakes/:id) | DELETE | Deletes a cake by ID            | Public      | id (string) | None                | None                                               | None    | None                  | 204: No Content, 404: Cake not found |

### Recipes API

Returns the same structure as dummyjson: `GET /recipes` returns `{ recipes, total, skip, limit }`.

| URL                                                              | Method | Description                          | Permissions | Parameters  | Optional Parameters                    | Body                                                                                          | Headers | Returns                                        | Status Codes                                              |
| ---------------------------------------------------------------- | ------ | ------------------------------------ | ----------- | ----------- | -------------------------------------- | --------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------- | --------------------------------------------------------- |
| [/recipes](https://adi-teacher-api.onrender.com/recipes)         | GET    | Retrieves recipes (paginated)        | Public      | None        | limit (default 30, 0 = all), skip      | None                                                                                          | None    | `{ recipes, total, skip, limit }`              | 200: Success                                              |
| [/recipes/:id](https://adi-teacher-api.onrender.com/recipes/:id) | GET    | Retrieves a specific recipe by ID    | Public      | id (string) | None                                   | None                                                                                          | None    | Recipe object                                  | 200: Success, 404: Recipe not found                       |
| [/recipes](https://adi-teacher-api.onrender.com/recipes)         | POST   | Adds a new recipe                    | Public      | None        | None                                   | Recipe object (name required; image, cuisine, rating, prepTimeMinutes, difficulty: קל/בינוני/קשה, ingredients) | None    | Created recipe object                          | 201: Created, 409: Validation error                       |
| [/recipes/:id](https://adi-teacher-api.onrender.com/recipes/:id) | PUT    | Updates an existing recipe (partial) | Public      | id (string) | None                                   | Partial recipe object (at least one field)                                                    | None    | Updated recipe object                          | 200: Success, 404: Recipe not found, 409: Validation error |
| [/recipes/:id](https://adi-teacher-api.onrender.com/recipes/:id) | DELETE | Deletes a recipe by ID               | Public      | id (string) | None                                   | None                                                                                          | None    | None                                           | 204: No Content, 404: Recipe not found                    |

### Products API

Stationery store products. Returns the same structure as dummyjson: `GET /products` returns `{ products, total, skip, limit }`.

| URL                                                                  | Method | Description                          | Permissions | Parameters  | Optional Parameters               | Body                                                                          | Headers | Returns                                | Status Codes                                               |
| -------------------------------------------------------------------- | ------ | ------------------------------------ | ----------- | ----------- | --------------------------------- | ----------------------------------------------------------------------------- | ------- | -------------------------------------- | ---------------------------------------------------------- |
| [/products](https://adi-teacher-api.onrender.com/products)           | GET    | Retrieves products (paginated)       | Public      | None        | limit (default 30, 0 = all), skip | None                                                                          | None    | `{ products, total, skip, limit }`     | 200: Success                                               |
| [/products/:id](https://adi-teacher-api.onrender.com/products/:id)   | GET    | Retrieves a specific product by ID   | Public      | id (string) | None                              | None                                                                          | None    | Product object                         | 200: Success, 404: Product not found                       |
| [/products](https://adi-teacher-api.onrender.com/products)           | POST   | Adds a new product                   | Public      | None        | None                              | Product object (title required; description, category, brand, price, stock, rating, image) | None    | Created product object                 | 201: Created, 409: Validation error                        |
| [/products/:id](https://adi-teacher-api.onrender.com/products/:id)   | PUT    | Updates an existing product (partial) | Public      | id (string) | None                              | Partial product object (at least one field)                                   | None    | Updated product object                 | 200: Success, 404: Product not found, 409: Validation error |
| [/products/:id](https://adi-teacher-api.onrender.com/products/:id)   | DELETE | Deletes a product by ID              | Public      | id (string) | None                              | None                                                                          | None    | None                                   | 204: No Content, 404: Product not found                    |

### Todos API

| URL                                                                              | Method | Description                         | Permissions | Parameters          | Optional Parameters | Body                            | Headers | Returns               | Status Codes                              |
| -------------------------------------------------------------------------------- | ------ | ----------------------------------- | ----------- | ------------------- | ------------------- | ------------------------------- | ------- | --------------------- | ----------------------------------------- |
| [/todos](https://adi-teacher-api.onrender.com/todos)                             | GET    | Retrieves todos for a specific user | Public      | user (query string) | None                | None                            | None    | Array of todo objects | 200: Success, 400: Missing user parameter |
| [/todos](https://adi-teacher-api.onrender.com/todos)                             | POST   | Adds a new todo                     | Public      | None                | None                | Todo object (title, when, user) | None    | Created todo object   | 201: Created                              |
| [/todos/:id/completed](https://adi-teacher-api.onrender.com/todos/:id/completed) | PUT    | Marks a todo as completed           | Public      | id (string)         | None                | None                            | None    | Updated todo object   | 200: Success, 404: Todo not found         |

### Quizzes API

| URL                                                      | Method | Description                           | Permissions | Parameters          | Optional Parameters | Body                                           | Headers | Returns               | Status Codes                                        |
| -------------------------------------------------------- | ------ | ------------------------------------- | ----------- | ------------------- | ------------------- | ---------------------------------------------- | ------- | --------------------- | --------------------------------------------------- |
| [/quizzes](https://adi-teacher-api.onrender.com/quizzes) | GET    | Retrieves quizzes for a specific user | Public      | user (query string) | None                | None                                           | None    | Array of quiz objects | 200: Success, 400: Missing user parameter           |
| [/quizzes](https://adi-teacher-api.onrender.com/quizzes) | POST   | Adds a new quiz                       | Public      | user (query string) | None                | Quiz object (question, answers, correctAnswer) | None    | Created quiz object   | 201: Created, 400: Validation error or missing user |

### GitHub API

| URL                                                    | Method | Description                               | Permissions | Parameters | Optional Parameters | Body                 | Headers | Returns             | Status Codes                                                                                  |
| ------------------------------------------------------ | ------ | ----------------------------------------- | ----------- | ---------- | ------------------- | -------------------- | ------- | ------------------- | --------------------------------------------------------------------------------------------- |
| [/github](https://adi-teacher-api.onrender.com/github) | POST   | Retrieves contents of a GitHub repository | Public      | None       | None                | {name, repo, branch} | None    | Repository contents | 200: Success, 400: Missing fields, 404: Repo not found, 403: Access denied, 500: Server error |

### Events API

All requests require an `x-api-key` header. Events are scoped to the value of this header.

| URL                                                               | Method | Description                                | Permissions | Parameters  | Optional Parameters | Body                         | Headers          | Returns                | Status Codes                                      |
| ----------------------------------------------------------------- | ------ | ------------------------------------------ | ----------- | ----------- | ------------------- | ---------------------------- | ---------------- | ---------------------- | ------------------------------------------------- |
| [/events](https://adi-teacher-api.onrender.com/events)             | GET    | Retrieves the caller's events               | API key     | None        | None                | None                         | `x-api-key`      | Array of event objects | 200: Success, 401: Missing API key                |
| [/events/:id](https://adi-teacher-api.onrender.com/events/:id)     | GET    | Retrieves an event by ID                     | API key     | id (string) | None                | None                         | `x-api-key`      | Event object           | 200: Success, 401: Missing API key, 404: Not found |
| [/events](https://adi-teacher-api.onrender.com/events)             | POST   | Creates an event                             | API key     | None        | None                | `{ title, start, end }`      | `x-api-key`      | Created event          | 201: Created, 400: Validation error, 401: Missing API key |
| [/events/:id](https://adi-teacher-api.onrender.com/events/:id)     | PUT    | Updates one of the caller's events            | API key     | id (string) | None                | Partial event object         | `x-api-key`      | Updated event          | 200: Success, 400: Validation error, 401: Missing API key, 403: Default event, 404: Not found |
| [/events/:id](https://adi-teacher-api.onrender.com/events/:id)     | DELETE | Deletes one of the caller's events            | API key     | id (string) | None                | None                         | `x-api-key`      | None                   | 204: No Content, 401: Missing API key, 403: Default event, 404: Not found |

### Sites API

Travel sites in Israel (read only). `GET /sites` returns an array of `{ id, name, area }`; `GET /sites/:id` returns `{ id, name, area, description, image }`, where `image` is an image URL.

| URL | Method | Description | Permissions | Parameters | Optional Parameters | Body | Headers | Returns | Status Codes |
| --- | ------ | ----------- | ----------- | ---------- | ------------------- | ---- | ------- | ------- | ------------ |
| [/sites](https://adi-teacher-api.onrender.com/sites) | GET | Retrieves all sites, sorted by name | Public | None | None | None | None | Array of `{ id, name, area }` | 200: Success |
| [/sites/:id](https://adi-teacher-api.onrender.com/sites/banias) | GET | Retrieves a specific site by ID (for example `banias`) | Public | id (string) | None | None | None | `{ id, name, area, description, image }` (image URL) | 200: Success, 404: Site not found |
### Notes

- All endpoints return JSON unless specified otherwise.
- Error responses include a message field with details.
- Authentication is not currently enforced on any endpoints.
- For POST /github, despite the route being GET, the controller expects a POST body; this may be a configuration error.
