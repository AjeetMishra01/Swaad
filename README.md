# Swaad - Homemade Tiffin Subscription Platform

Swaad is a full-stack web application designed to connect users with authentic homemade tiffin services. It provides a seamless platform for customers to subscribe to meal plans, for home chefs (Makers) to manage their menus and orders, and for delivery partners to coordinate deliveries.

## 🚀 Key Features

### 🖥️ Frontend (Client-Side)
Building with **React.js (Vite)** and **Material UI (MUI)** for a modern, responsive, and visually appealing user experience.

*   **Landing Page**:
    *   Interactive and attractive landing page featuring particle effects (`tsparticles`).
    *   Clear value proposition for Customers, Makers, and Delivery Partners.
*   **Authentication & Authorization**:
    *   Secure Login and Signup pages for different user roles.
    *   Context-based state management for authentication.
*   **Customer Portal**:
    *   **Browsing**: Explore various home kitchens and their tiffin menus.
    *   **Subscriptions**: Easy subscription management for daily/weekly/monthly meal plans.
    *   **Dashboard**: User-friendly dashboard to track active subscriptions and order history.
    *   **Profile**: Manage personal details and preferences.
*   **Maker (Kitchen) Portal**:
    *   **Dashboard**: comprehensive view of active orders and kitchen performance.
    *   **Menu Management**: Tools to add, update, and manage daily menu items.
    *   **Reviews**: View and manage customer feedback.
*   **Delivery Partner Portal**:
    *   Dedicated interface for delivery partners to manage assigned deliveries.
*   **Responsive Design**: optimized for both desktop and mobile devices.

### ⚙️ Backend (Server-Side)
Powered by **Node.js** and **Express.js**, ensuring a robust and scalable API architecture.

*   **API Architecture**:
    *   RESTful API endpoints structured for scalability.
    *   Modular route handling (`auth`, `kitchen`, `menu`, `order`, `notification`, `review`, `subscription`, `user`).
*   **Database Management**:
    *   **MongoDB** database with **Mongoose** ODM for structured data modeling.
    *   Defined schemas for `User`, `Kitchen`, `MenuItem`, `Order`, `Subscription`, `Review`, and `Notification`.
*   **Security & Authentication**:
    *   **JWT (JSON Web Token)** based stateless authentication.
    *   **Bcryptjs** for secure password hashing.
    *   **CORS** configuration for secure cross-origin requests.
    *   **Express-Validator** for robust incoming request validation.
*   **Utilities**:
    *   **Morgan** for HTTP request logging.
    *   **Dotenv** for secure environment variable management.

## 🛠️ Tech Stack

### Frontend
-   **Library**: React.js (Vite)
-   **Styling**: Material UI (@mui/material), Emotion, CSS
-   **Routing**: React Router DOM
-   **HTTP Client**: Axios
-   **Animations**: tsparticles

### Backend
-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **Database**: MongoDB (Mongoose)
-   **Authentication**: JWT, bcryptjs
-   **Tools**: Nodemon (dev), Morgan (logging)

## 📂 Project Structure

The project is organized into two main directories:
-   `frontend/`: Contains the React client application.
-   `backend/`: Contains the Node.js/Express API server.
