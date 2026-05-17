# Architecture

Simple 4 layer setup:

- routes - handle http in/out
- controller - accept req from route and pass to services
- services - cart logic, in-memory map
- clients - fake salesforce client with context expiry

No DB. Everything in memory. Salesforce context expires after 30s, the client just checks that before doing anything.

Folder structure:

src/
  types/       - Cart and CartItem interfaces
  clients/     - fake SF client
  services/    - CartService (the main logic)
  controller/  - bridge betwen route and services
  routes/      - express handlers  and should validate using joi
  middleware/  - should have incoming req validation using joi
  schemaValidation/  - it should have joi schema validation for routes
  index.ts     - start the server
tests/
  - unit tests for CartService

