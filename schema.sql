CREATE TABLE IF NOT EXISTS shopping_users (
  user_id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT
);

CREATE TABLE IF NOT EXISTS shopping_lists (
  list_id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES shopping_users(user_id) ON DELETE CASCADE,
  list_name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS shopping_items (
  item_id SERIAL PRIMARY KEY,
  list_id INTEGER REFERENCES shopping_lists(list_id) ON DELETE CASCADE,
  item_name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  is_purchased BOOLEAN NOT NULL DEFAULT FALSE
);

-- Create a sample user
INSERT INTO shopping_users (name, email)
VALUES ('Test User', 'demo-shopping@example.com')
ON CONFLICT (email) DO NOTHING;

-- Create a shopping list for the user
INSERT INTO shopping_lists (user_id, list_name)
SELECT user_id, 'Weekly Groceries'
FROM shopping_users
WHERE email = 'demo-shopping@example.com'
  AND NOT EXISTS (
      SELECT 1
      FROM shopping_lists
      WHERE user_id = shopping_users.user_id
        AND list_name = 'Weekly Groceries'
  );

-- Add sample items to the list
INSERT INTO shopping_items (list_id, item_name, quantity)
SELECT
    sl.list_id,
    items.item_name,
    items.quantity
FROM shopping_lists sl
JOIN shopping_users u ON sl.user_id = u.user_id
CROSS JOIN (
    VALUES
        ('Milk', 2),
        ('Bread', 1),
        ('Eggs', 12)
) AS items(item_name, quantity)
WHERE u.email = 'demo-shopping@example.com'
  AND sl.list_name = 'Weekly Groceries'
  AND NOT EXISTS (
      SELECT 1
      FROM shopping_items si
      WHERE si.list_id = sl.list_id
        AND si.item_name = items.item_name
  );

-- Create a sample user2
INSERT INTO shopping_users (name, email)
VALUES ('User2', 'demo2-shopping@example.com')
ON CONFLICT (email) DO NOTHING;

-- Create a shopping list for user2
INSERT INTO shopping_lists (user_id, list_name)
SELECT user_id, 'Birthday List'
FROM shopping_users
WHERE email = 'demo2-shopping@example.com'
  AND NOT EXISTS (
      SELECT 1
      FROM shopping_lists
      WHERE user_id = shopping_users.user_id
        AND list_name = 'Birthday List'
  );

-- Add sample items to the list for user2
INSERT INTO shopping_items (list_id, item_name, quantity)
SELECT
    sl.list_id,
    items.item_name,
    items.quantity
FROM shopping_lists sl
JOIN shopping_users u ON sl.user_id = u.user_id
CROSS JOIN (
    VALUES
        ('Cake', 1),
        ('Candles', 5),
        ('Cupcake', 12)
) AS items(item_name, quantity)
WHERE u.email = 'demo2-shopping@example.com'
  AND sl.list_name = 'Birthday List'
  AND NOT EXISTS (
      SELECT 1
      FROM shopping_items si
      WHERE si.list_id = sl.list_id
        AND si.item_name = items.item_name
  );

ALTER TABLE shopping_lists
ADD COLUMN IF NOT EXISTS owner_id INTEGER REFERENCES users(id) ON DELETE CASCADE;

ALTER TABLE users
ADD COLUMN IF NOT EXISTS email TEXT,
ADD COLUMN IF NOT EXISTS phone TEXT;

ALTER TABLE users
ADD COLUMN IF NOT EXISTS card_name TEXT,
ADD COLUMN IF NOT EXISTS card_number TEXT,
ADD COLUMN IF NOT EXISTS card_expiry TEXT,
ADD COLUMN IF NOT EXISTS card_cvv TEXT;
