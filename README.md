# Shopping List App

**Render URL:** https://shopping-app-pp9b.onrender.com

It is a web application designed to simplify everyday shopping through organized shopping lists, product browsing, cart management, and personalized user profiles.

---

### The Development Journey
- Starting with the frontend and expanding it into a full web app, our focus was on how the individual parts of a shopping website work together, from the first screen a user sees to the final checkout step.
- We created the initial pages, organized the structure, and established navigation between the main screens.
- We improved the page layouts, centered buttons, and added icons.
- We developed the shopping experience through product cards, quantity controls, and cart interactions.
- We extended the checkout process by adding a payment page, creating a complete shopping workflow.
- We tested interactions between pages: a valid account opens the home page, while invalid credentials display an error message. The shopping list allows the user to add, update, and clear the list. An empty cart shows a message that no items have been added yet. The user profile allows the user to save their name, email, and phone number, and saving displays a confirmation message. The checkout page shows the order summary and navigates to payment.

---

### Main Features
- User registration and login
- Shopping list management
- Product browsing and quantity selection
- Shopping cart
- User profile
- Checkout and payment

---

### Application Workflow
`Login/Signup --> Home Page --> Shopping List --> Browse Products --> Shopping Cart --> Checkout --> Payment`

Users can also manage their profile from the home page.

---

### Obstacles Encountered
- **Moving from Java to persistent storage:** The Spring Java prototype only kept items in memory, so everything disappeared on restart and had to be rebuilt around PostgreSQL.
- **Database table collision:** Running the shopping SQL failed at first because a `users` table from an earlier project already existed with different columns.
- **Default Express page override:** After scaffolding the Node project, `/` kept loading the default Express welcome page until `public/index.html` was removed.
- **Broken cart logic:** On the shopping page, duplicate IDs and a single shared counter caused item counts to clash, the **Add to Cart** button vanished after one click, and `+`/`-` needed to adjust card quantity without changing the cart total until **Add to Cart** was clicked.
- **Scattered styles and scripts:** CSS and JavaScript were originally inline inside every HTML file, making color and layout updates hard to maintain.
- **Auth & routing bugs after merging:**
  - The logout link reloaded `/home` instead of returning to `/users/login`, and app pages were still accessible while logged out.
  - Logging in redirected to `/users/profile` instead of `/home`.
  - `/profile` showed a hardcoded sample user instead of the signed-in user's details.
  - `/list` wasn't tied to the logged-in user and didn't allow creating or naming new lists.
- **Checkout validation gaps:** Needed to require a non-empty cart, remove the skip-payment option, validate payment formats, and remember saved payment info per user.
- **Layout & mobile responsiveness:** `/list`, `/profile`, and `/checkout` looked plain and left-aligned, `shop.css` had a broken CSS rule overriding button styles, and `login.html` / `signup.html` were missing mobile viewport settings.

---

### Where AI Was Used
- **Database setup:** Resolving the `users` table collision.
- **Deployment help:** Generating git push and `psql` commands to update and verify the Render PostgreSQL schema.
- **UI & mobile polish:** Centering `/list`, `/profile`, and `/checkout` into matching cards, fixing the `shop.css` syntax/button override, and making all pages mobile responsive. 
