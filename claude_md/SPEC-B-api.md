# API Endpoints

Base: `/api/cart`

POST /api/cart  
body: { accountId }  
returns: cart object (201)

GET /api/cart/:cartId  
returns: cart or 404

POST /api/cart/:cartId/items  
body: { productId, quantity, price }  
returns: updated cart

DELETE /api/cart/:cartId/items/:itemId  
returns: updated cart or 404

DELETE /api/cart/:cartId  
returns: 204

Error format: `{ "error": "message" }`
