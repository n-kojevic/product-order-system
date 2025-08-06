Project:
name: Order System

Description: A simple product order management system using Node.js, Express, and PostgreSQL.

Technologies:
backend: - Node.js - Express - PostgreSQL - pg - dotenv - cors

frontend: - HTML - CSS - JavaScript (Vanilla)

Folder-structure: - server.js - db.js - public/ - index.html - script.js - styles.css

Features: - View list of products - Add new product - Fetch products from PostgreSQL database - RESTful API (GET and POST)

Requirements: - Node.js >= 14 - PostgreSQL >= 12 - npm (Node Package Manager)

Setup-instructions:
1-clone-project:
description: Clone the repository and navigate to the project folder.

commands: - git clone https://github.com/your-username/your-repo.git - cd your-repo

2-install-dependencies:
description: Initialize npm (if needed) and install required packages.

commands: - npm init -y - npm install express pg cors dotenv

3-create-database:
description: Create a PostgreSQL database and the necessary table.

Database: order_system

Table:
name: products

Schema: |
CREATE TABLE products (
id SERIAL PRIMARY KEY,
name VARCHAR(100),
price NUMERIC
);

4-start-server:
description: Run the backend server.

Command: node server.js
output: ✅ Server is listening at http://localhost:5000

5-open-frontend:
Description: |
Open `index.html` manually in the browser or use a Live Server
(such as the VS Code Live Server extension) to serve the frontend.

Note: Ensure the API URL in `script.js` is set to `http://localhost:5000/products`
