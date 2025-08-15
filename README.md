# 💸 Expense Tracker – MERN Stack

This is a full-featured expense tracking application built from scratch using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js).  
It is designed to help users **securely log in**, **track their income and expenses**, and even **export their financial data** for better management.

---

## 🚀 Features

- **Secure User Authentication:**  
  - JWT (JSON Web Token) authentication for secure login and access.
  - Login page with email and password fields.
  - Registration page with profile image upload.

- **Intuitive Dashboard:**  
  - Overview with three summary cards: **Total Balance** (income minus expenses), **Total Income**, and **Total Expenses**.
  - Lists of the most recent income and expense transactions.
  - **Financial overview section** with a pie chart visualizing total balance, expenses, and income.
  - **Bar chart** tracking spending trends over the last 30 days.
  - **Pie chart** showing income sources for the last 60 days.
  - Recent income and expense entries displayed as cards, with a "See More" button for detailed pages.

- **Detailed Income Management:**  
  - Income page with a **bar chart** showing daily income trends.
  - Grid listing all registered income sources (e.g., salary, freelance).
  - Add new income sources via a popup (emoji picker, name, value, date).
  - Delete income records from the database.
  - Toast notifications for actions (e.g., "income added successfully").

- **Detailed Expense Management:**  
  - Expense page with a **line chart** showing daily expense patterns.
  - Grid listing all registered expenses (e.g., rent, groceries, food).
  - Add new expenses via a popup (emoji picker, category, value, date).
  - Delete expense records from the database.
  - Toast notifications for actions (e.g., "expense added successfully").

- **Financial Data Export:**  
  - Download both income and expense data in **Excel format** for easy export and analysis.

- **Mobile Responsive Experience:**  
  - Fully responsive design.
  - Sidebar collapses on smaller screens.
  - Charts remain interactive and all actions work smoothly on mobile devices.

---

## 🛠️ Tech Stack

- **MongoDB:** Database for storing user, income, and expense data.
- **Express.js:** Backend framework powering the application server.
- **React.js:** Frontend library for building an interactive user interface.
- **Node.js:** JavaScript runtime for running Express.js on the server.

---

## ⚡ Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-user/mern-expense-tracker.git
   cd mern-expense-tracker
Install backend dependencies:

Bash

cd backend
npm install
Install frontend dependencies:

Bash

cd ../frontend
npm install
Set up environment variables:

Create a .env file in the backend directory with your MongoDB URI, JWT secret, etc.
Run the backend server:

Bash

npm start
Run the frontend app:

Bash

npm start
Access the app:
Open http://localhost:3000 in your browser.

🧪 Tests
(Add instructions here if you have automated tests for backend or frontend.)

💡 Best Practices
JWT authentication for secure user sessions
Modular codebase (separate backend and frontend)
Responsive design for all devices
Data export for user convenience
Clean and interactive UI

LinkedIn | GitHub
Thank you for visiting! If you like this project, please star the repo and follow me on GitHub.
Happy coding! 🚀
