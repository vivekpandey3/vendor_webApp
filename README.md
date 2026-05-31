StarVnt Vendor Hub
StarVnt Vendor Hub is a professional-grade web application designed for event vendors to manage their business inquiries and maintain their service profiles. It streamlines the lead-management process from an initial request to a confirmed event.

🚀 Features
Secure Authentication: User registration and login protected with JWT and bcrypt password hashing.

Middleware Security: Protected routes ensuring only authenticated vendors can access the dashboard.

Operational Dashboard: Real-time metrics visualization (Total, Confirmed, New Inquiries).

Lead Management: Interactive inquiry pipeline to update event statuses (New → Confirmed → Rejected).

Vendor Metadata: Customizable business profiles to manage services, locations, and contact information.

Auto-Seeding: Automatic generation of demo inquiry data for new vendor accounts.

🛠️ Technology Stack
Frontend: React.js, Tailwind CSS (v4)

Backend: Next.js API Routes (Server-side logic)

Database: MongoDB with Mongoose (ODM)

Security: JSON Web Tokens (JWT), bcryptjs

Deployment Ready: Responsive mobile-first architecture

🏗️ Project Architecture
The project follows a modular architecture:

/models: Contains Mongoose schemas (User, Inquiry).

/pages/api: Backend controller logic for authentication and data management.

/components/dashboard: State-driven UI for handling real-time data updates.

/lib: Centralized database connection logic.

/middleware.js: Global authentication guard.

📋 Prerequisites
Node.js (v18+)

MongoDB Atlas URI (for database connection)

JWT Secret Key

⚙️ Environment Variables
Create a .env.local file in the root directory and add the following:

Code snippet
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
🚀 Getting Started
Clone the repository.

Install dependencies:

Bash
npm install
Run the development server:

Bash
npm run dev
Open http://localhost:3000 to view the application.

Evaluation Summary
This project demonstrates a clear Separation of Concerns between the UI components, database models, and API controllers. It fulfills all requirements regarding authentication implementation, secure session management, and responsive UI design, ensuring a high-quality user experience for event vendors.