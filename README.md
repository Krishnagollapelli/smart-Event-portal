# Smart Event Registration Portal

A modern, full-stack web application for managing events, registrations, and attendance with QR-based ticket verification.

---

## Directory Hierarchy

```
smart-event-portal/
├── README.md
├── .gitignore
│
├── backend/                          # Node.js + Express API Server
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── server.js                 # Entry point
│       ├── config/
│       │   ├── database.js           # MongoDB connection
│       │   └── constants.js          # App-wide constants
│       ├── models/
│       │   ├── User.js               # User schema (Participant/Organizer/Admin)
│       │   ├── Event.js              # Event schema
│       │   ├── Registration.js       # Registration + QR ticket schema
│       │   ├── OrganizerRequest.js   # Organizer approval request schema
│       │   └── AuditLog.js           # Audit log schema
│       ├── controllers/
│       │   ├── authController.js     # Register, login, logout, reset password
│       │   ├── eventController.js    # CRUD for events
│       │   ├── registrationController.js  # Register for events, QR tickets
│       │   ├── attendanceController.js    # QR scan, attendance verification
│       │   ├── organizerController.js     # Organizer request workflow
│       │   ├── adminController.js         # Super admin operations
│       │   └── analyticsController.js     # Charts, reports, exports
│       ├── middleware/
│       │   ├── authMiddleware.js     # JWT verification
│       │   ├── roleMiddleware.js     # Role-based access control
│       │   ├── validateMiddleware.js # Request validation (express-validator)
│       │   └── rateLimitMiddleware.js # Rate limiting
│       ├── routes/
│       │   ├── authRoutes.js
│       │   ├── eventRoutes.js
│       │   ├── registrationRoutes.js
│       │   ├── attendanceRoutes.js
│       │   ├── organizerRoutes.js
│       │   ├── adminRoutes.js
│       │   └── analyticsRoutes.js
│       └── utils/
│           ├── jwtUtils.js           # JWT sign/verify helpers
│           ├── emailUtils.js         # Nodemailer email sender
│           ├── qrUtils.js            # QR code generation (qrcode library)
│           ├── csvUtils.js           # CSV export helper
│           └── tokenUtils.js         # Secure token generation
│
└── frontend/                         # React + Vite SPA
    ├── package.json
    ├── vite.config.js
    ├── index.html
    ├── tailwind.config.js
    └── src/
        ├── main.jsx                  # App entry
        ├── App.jsx                   # Router root
        ├── index.css                 # Global styles + design tokens
        │
        ├── context/
        │   ├── AuthContext.jsx       # Auth state + provider
        │   └── ThemeContext.jsx      # Dark mode provider
        │
        ├── hooks/
        │   ├── useAuth.js
        │   ├── useEvents.js
        │   └── useToast.js
        │
        ├── services/
        │   └── api.js                # Axios instance + all API calls
        │
        ├── utils/
        │   ├── formatters.js         # Date, currency formatters
        │   └── validators.js         # Form validation helpers
        │
        ├── components/
        │   ├── common/
        │   │   ├── Navbar.jsx
        │   │   ├── Footer.jsx
        │   │   ├── Sidebar.jsx
        │   │   ├── LoadingSpinner.jsx
        │   │   ├── Toast.jsx
        │   │   ├── Modal.jsx
        │   │   ├── Badge.jsx
        │   │   ├── StatCard.jsx
        │   │   ├── EventCard.jsx
        │   │   └── ProtectedRoute.jsx
        │   │
        │   ├── auth/
        │   │   ├── LoginForm.jsx
        │   │   ├── RegisterForm.jsx
        │   │   └── ForgotPasswordForm.jsx
        │   │
        │   ├── participant/
        │   │   ├── TicketCard.jsx
        │   │   ├── RegistrationList.jsx
        │   │   └── OrganizerRequestForm.jsx
        │   │
        │   ├── organizer/
        │   │   ├── EventForm.jsx
        │   │   ├── QRScanner.jsx
        │   │   ├── ParticipantTable.jsx
        │   │   └── AttendanceReport.jsx
        │   │
        │   └── admin/
        │       ├── UserTable.jsx
        │       ├── OrganizerApprovals.jsx
        │       └── AuditLogTable.jsx
        │
        └── pages/
            ├── LandingPage.jsx
            ├── auth/
            │   ├── LoginPage.jsx
            │   ├── RegisterPage.jsx
            │   ├── VerifyEmailPage.jsx
            │   └── ForgotPasswordPage.jsx
            ├── participant/
            │   ├── ParticipantDashboard.jsx
            │   ├── EventsPage.jsx
            │   ├── EventDetailPage.jsx
            │   ├── MyTicketsPage.jsx
            │   ├── RegistrationHistoryPage.jsx
            │   └── ProfilePage.jsx
            ├── organizer/
            │   ├── OrganizerDashboard.jsx
            │   ├── MyEventsPage.jsx
            │   ├── CreateEventPage.jsx
            │   ├── EditEventPage.jsx
            │   ├── EventRegistrationsPage.jsx
            │   ├── ScannerPage.jsx
            │   └── EventAnalyticsPage.jsx
            └── admin/
                ├── AdminDashboard.jsx
                ├── UsersPage.jsx
                ├── OrganizerRequestsPage.jsx
                ├── AdminEventsPage.jsx
                ├── AuditLogsPage.jsx
                └── PlatformAnalyticsPage.jsx
```

---

## Tech Stack

| Layer         | Technology                                    |
| ------------- | --------------------------------------------- |
| Frontend      | React 18, Vite, Tailwind CSS, React Router v6 |
| Charts        | Recharts                                      |
| QR Generation | qrcode.react                                  |
| QR Scanning   | html5-qrcode                                  |
| Backend       | Node.js, Express.js                           |
| Database      | MongoDB + Mongoose                            |
| Auth          | JWT (jsonwebtoken) + bcryptjs                 |
| Email         | Nodemailer                                    |
| QR Server     | qrcode (npm)                                  |
| Validation    | express-validator                             |
| Export        | json2csv                                      |

---

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Fill in your MongoDB URI, JWT secret, and email config
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Environment Variables (backend/.env)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/smart-event-portal
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your@email.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:5173
SUPER_ADMIN_EMAIL=admin@portal.com
SUPER_ADMIN_PASSWORD=Admin@123
```

---

## API Endpoints

### Auth

| Method | Endpoint                        | Access |
| ------ | ------------------------------- | ------ |
| POST   | /api/auth/register              | Public |
| POST   | /api/auth/login                 | Public |
| POST   | /api/auth/logout                | Auth   |
| GET    | /api/auth/verify-email/:token   | Public |
| POST   | /api/auth/forgot-password       | Public |
| POST   | /api/auth/reset-password/:token | Public |
| GET    | /api/auth/me                    | Auth   |

### Events

| Method | Endpoint        | Access          |
| ------ | --------------- | --------------- |
| GET    | /api/events     | Public          |
| GET    | /api/events/:id | Public          |
| POST   | /api/events     | Organizer       |
| PUT    | /api/events/:id | Organizer       |
| DELETE | /api/events/:id | Organizer/Admin |

### Registrations

| Method | Endpoint                          | Access      |
| ------ | --------------------------------- | ----------- |
| POST   | /api/registrations                | Participant |
| GET    | /api/registrations/my             | Participant |
| GET    | /api/registrations/event/:eventId | Organizer   |
| GET    | /api/registrations/ticket/:id     | Auth        |

### Attendance

| Method | Endpoint                       | Access    |
| ------ | ------------------------------ | --------- |
| POST   | /api/attendance/scan           | Organizer |
| GET    | /api/attendance/event/:eventId | Organizer |

### Organizer Requests

| Method | Endpoint                            | Access      |
| ------ | ----------------------------------- | ----------- |
| POST   | /api/organizer-requests             | Participant |
| GET    | /api/organizer-requests/my          | Participant |
| GET    | /api/organizer-requests             | Admin       |
| PUT    | /api/organizer-requests/:id/approve | Admin       |
| PUT    | /api/organizer-requests/:id/reject  | Admin       |

### Admin

| Method | Endpoint              | Access |
| ------ | --------------------- | ------ |
| GET    | /api/admin/users      | Admin  |
| PUT    | /api/admin/users/:id  | Admin  |
| DELETE | /api/admin/users/:id  | Admin  |
| GET    | /api/admin/audit-logs | Admin  |
| GET    | /api/admin/analytics  | Admin  |

### Analytics

| Method | Endpoint                       | Access          |
| ------ | ------------------------------ | --------------- |
| GET    | /api/analytics/registrations   | Organizer/Admin |
| GET    | /api/analytics/attendance      | Organizer/Admin |
| GET    | /api/analytics/events          | Admin           |
| GET    | /api/analytics/export/:eventId | Organizer/Admin |

---

## Role Permissions Matrix

| Feature             | Participant | Organizer | Super Admin |
| ------------------- | :---------: | :-------: | :---------: |
| Browse Events       |     ✅      |    ✅     |     ✅      |
| Register for Events |     ✅      |    ✅     |     ✅      |
| Download QR Ticket  |     ✅      |    ✅     |     ✅      |
| Create Events       |     ❌      |    ✅     |     ✅      |
| Scan QR Tickets     |     ❌      |    ✅     |     ✅      |
| Approve Organizers  |     ❌      |    ❌     |     ✅      |
| Manage Users        |     ❌      |    ❌     |     ✅      |
| View Audit Logs     |     ❌      |    ❌     |     ✅      |
| Platform Analytics  |     ❌      |    ❌     |     ✅      |

---

## Security Features

- JWT-based stateless authentication
- Bcrypt password hashing (salt rounds: 12)
- Email verification before access
- Rate limiting on auth routes
- QR token validation (server-side only)
- Role-based route protection
- Duplicate registration prevention
- Capacity enforcement
- Fake ticket detection

---

## License

MIT License — Built for internship assessment.
