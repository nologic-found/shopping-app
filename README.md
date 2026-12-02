### Todo
- Add user login and Authentication: Nermeen
- Make it look more modern: Nermeen
- work with mobile interface: Brad

### Ai use
Here's where Ai helped.

- Spotting why CREATE TABLE IF NOT EXISTS users collided with an existing schema, why public/index.html blocked /, and why the shared count variable broke multi-item carts.

- Refactoring into Clean Modules: Separating one large routes/index.js and inline HTML scripts into db/pool.js, separate route files, api.js, catalog.js, and a single theme.css variable file.

- Designing Predictable Cart UX: Fixing the interaction between -/+ quantity selection, keeping Add to Cart visible, updating the cart summary only on Add to Cart, and passing the final cart cleanly to checkout.js.


