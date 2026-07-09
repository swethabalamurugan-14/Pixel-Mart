# 🎨 PixelMart – Digital Art & Design Assets Marketplace

A full-stack web application that allows digital artists and designers to upload, manage, browse, and purchase digital assets such as illustrations, icons, templates, graphics, and UI kits.

> 🚧 **Project Status:** This project is currently under development as part of my Final Year Project. Core functionalities have been implemented, while additional features, testing, and optimizations are still in progress.

---

## 📖 Table of Contents

- About
- Features
- Tech Stack
- Project Structure
- Installation
- Environment Variables
- Running the Project
- Available Scripts
- Future Enhancements
- Screenshots
- Contributing
- Author
- License

---

# 📌 About

PixelMart is designed to provide a marketplace where creators can securely publish and sell digital products while customers can easily discover and purchase high-quality design assets.

The application includes separate interfaces for buyers, sellers, and administrators.

---

# ✨ Features

### User Features

- User Registration
- User Login
- Browse Marketplace
- Search Assets
- View Asset Details
- Shopping Cart
- Order Management
- User Dashboard

### Seller Features

- Seller Dashboard
- Upload Digital Assets
- Manage Products
- View Orders

### Admin Features

- Admin Dashboard
- Manage Users
- Manage Products
- Manage Orders

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- JavaScript
- Tailwind CSS
- React Router

## Backend

- Node.js
- Express.js

## Database

- MongoDB *(Update if you are using another database.)*

---

# 📁 Project Structure

```
PixelMart
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   └── server.js
│
├── README.md
└── .gitignore
```

---

# 💻 Installation

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/pixelmart-digital-marketplace.git
```

Move into the project folder.

```bash
cd pixelmart-digital-marketplace
```

---

## 2️⃣ Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## 3️⃣ Install Backend Dependencies

Open another terminal.

```bash
cd backend
npm install
```

---

# 🔑 Environment Variables

Create a file named:

```
backend/.env
```

Example:

```env
PORT=5000

MONGODB_URI=your_database_connection_string

JWT_SECRET=your_secret_key
```

> **Note:** Never commit your `.env` file to GitHub.

---

# ▶ Running the Application

## Start Backend

```bash
cd backend
npm start
```

or

```bash
npm run dev
```

---

## Start Frontend

```bash
cd frontend
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

# 📦 Available Scripts

Frontend

```bash
npm run dev
npm run build
npm run preview
```

Backend

```bash
npm start
npm run dev
```

---

# 🚀 Future Enhancements

- Payment Gateway Integration
- Wishlist
- Ratings & Reviews
- AI Asset Recommendations
- Email Verification
- Notifications
- Download History
- Dark Mode
- Multi-language Support

---

# 📸 Screenshots

Add screenshots here.

```
screenshots/
├── home.png
├── marketplace.png
├── login.png
├── dashboard.png
└── admin.png
```

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a new branch.
3. Commit your changes.
4. Push to your branch.
5. Open a Pull Request.

---

# 👩‍💻 Author

**Swetha Balamurugan**

GitHub:
https://github.com/swethabalamurugan-14

LinkedIn:
https://linkedin.com/in/swethabalamurugan

---

# 📜 License

This project is developed for educational purposes as part of a Final Year Project.
