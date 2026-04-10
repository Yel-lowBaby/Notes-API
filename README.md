📝 Notes API

A secure and scalable RESTful API for managing personal notes with user authentication and authorization.

⸻

🚀 Features
	•	🔐 User Registration & Login (JWT Authentication)
	•	📝 Create, Read, Update, Delete Notes (CRUD)
	•	👤 User-specific notes (each user sees only their notes)
	•	🔒 Protected routes with middleware
	•	📄 Pagination support
	•	🔍 Search notes by title
	•	⚙️ Clean and scalable project structure
	•	🌱 Environment variables with dotenv

⸻

🛠 Tech Stack
	•	Node.js
	•	Express.js
	•	MongoDB
	•	Mongoose
	•	JSON Web Token (JWT)
	•	dotenv

📁 Project Structure
project-root/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── noteController.js
│   └── authController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── Note.js
│   └── User.js
│
├── routes/
│   ├── noteRoutes.js
│   └── authRoutes.js
│
├── .env
├── .gitignore
├── index.js
└── README.md

⚙️ Installation & Setup

1️⃣ Clone the repository
git clone https://github.com/Yel-lowBaby/Notes-API.git
cd notes-api

2️⃣ Install dependencies
npm install

3️⃣ Create .env file
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/notesDB
JWT_SECRET=your_secret_key

4️⃣ Run the server
npm run dev


🔐 Authentication

All protected routes require a Bearer token.

Header format:
Authorization: Bearer YOUR_TOKEN


📬 API Endpoints

🔑 Auth Routes

➤ Register User
POST /api/auth/register

Body:
{
  "name": "John Doe",
  "email": "john@mail.com",
  "password": "123456"
}

➤ Login User
POST /api/auth/login

Body:
{
  "email": "john@mail.com",
  "password": "123456"
}

Response:
{
  "message": "Login successful",
  "token": "your_jwt_token"
}


📝 Notes Routes (Protected)

➤ Create Note
POST /api/notes

Body:
{
  "title": "My Note",
  "content": "This is a note"
}

➤ Get Notes (Pagination + Search)
GET /api/notes

Query Params:
?page=1
?search=keyword

Example:
GET /api/notes?search=test&page=1

➤ Update Note
PUT /api/notes/:id

Body:
{
  "title": "Updated Title",
  "content": "Updated content"
}

➤ Delete Note
DELETE /api/notes/:id


🔒 Authorization
	•	Users can only:
	•	View their own notes
	•	Update their own notes
	•	Delete their own notes


🧪 Testing
Use tools like Postman to test endpoints.


⚠️ Important Notes
	•	Do NOT commit your .env file
	•	Ensure MongoDB server is running locally
	•	Always include Authorization header for protected routes

👨‍💻 Author

Olayinka Adedapo Abioye
Backend Developer in progress → Backend Engineer loading… 😤🔥

📌 Future Improvements
	•	🌍 Deployment (Render / Railway)
	•	🖥 Frontend integration
	•	📊 Advanced filtering & sorting
	•	🧾 API documentation (Swagger)


⭐ Final Note
This project demonstrates a complete backend system with authentication, authorization, and user-specific data handling.

Built with consistency, debugging, and growth mindset 💪