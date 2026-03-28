# 1️⃣ Initialize Git repo
git init

# 2️⃣ Create README.md with project description
cat > README.md <<EOL
# 📚 Book API (Express.js CRUD)

A simple RESTful API built with Node.js and Express.js, demonstrating CRUD (Create, Read, Update, Delete) operations with in-memory data storage.

---

## 🚀 Features
- Get all books
- Get a single book by ID
- Add a new book
- Update an existing book
- Delete a book
- JSON-based API responses

---

## 🛠️ Tech Stack
- Node.js
- Express.js

---

## 📂 Project Structure
\`\`\`
project-folder/
│── app.js
│── package.json
\`\`\`

---

## ⚙️ Installation & Setup
1. Clone the repository:
\`\`\`bash
git clone https://github.com/your-username/Book-API-Express-CRUD.git
\`\`\`
2. Navigate to project folder:
\`\`\`bash
cd Book-API-Express-CRUD
\`\`\`
3. Install dependencies:
\`\`\`bash
npm install
\`\`\`
4. Start the server:
\`\`\`bash
node app.js
\`\`\`
Server runs at http://localhost:3000

---

## 📡 API Endpoints
- GET /get → Get all books
- GET /get/:id → Get single book
- POST /add → Add a book (body: {"title": "Book Name"})
- PUT /update/:id → Update book (body: {"title": "Updated Name"})
- DELETE /delete/:id → Delete book

---

## ⚠️ Notes
- In-memory storage (resets on server restart)
- Use Postman / Thunder Client / Browser for testing

---

## 👨‍💻 Author
Beginner-friendly Node.js project to learn REST APIs
EOL
