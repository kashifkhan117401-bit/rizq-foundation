# Rizq Foundation

> A beautiful full-stack charity platform built for Pakistan — with donation campaigns, admin verification, and secure payment support.

---

## ✨ Overview

`Rizq Foundation` is a production-ready NGO web platform designed to accept donations, manage campaigns, and support manual and digital payment workflows. It includes:

- A responsive React frontend powered by Vite and Tailwind CSS
- A secure Express backend with JWT authentication and MongoDB persistence
- Support for manual Meezan Bank transfers plus JazzCash and EasyPaisa wallet payment flows
- Admin dashboard for campaign management, donation review, and receipt verification

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express, MongoDB, Mongoose, JWT, Multer |
| Frontend | React 18, Vite, React Router, Tailwind CSS, Axios |
| Payments | JazzCash Mobile Wallet, EasyPaisa, Meezan Bank manual transfer |
| Dev Tools | dotenv, nodemon, ESLint, Prettier |

---

## 📁 Project Structure

```text
rizq-foundation/
├── backend/
│   ├── src/
│   │   ├── config/        # DB connection
│   │   ├── models/        # User, Campaign, Donation, Volunteer, ContactMessage
│   │   ├── controllers/   # Route handlers
│   │   ├── routes/        # Express routers
│   │   ├── services/      # JazzCash, EasyPaisa, email service
│   │   ├── middleware/    # auth, upload, error handling
│   │   ├── utils/         # token/ref generators, DB seed script
│   │   └── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── pages/          # Home, About, Causes, CampaignDetail, Donate, Volunteer, Contact, AdminLogin, AdminDashboard, NotFound
    │   ├── components/     # Navbar, Footer, CampaignCard, Layout, ProtectedRoute
    │   ├── context/        # AuthContext
    │   └── api/            # Axios client
    ├── package.json
    └── vite.config.js
```

---

## 🛠️ Setup Guide

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

> The frontend proxies `/api` and `/uploads` to `http://localhost:5000` during development.

---

## 🔧 Environment Configuration

### Required backend env variables

- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `MEEZAN_ACCOUNT_TITLE`
- `MEEZAN_ACCOUNT_NUMBER`
- `MEEZAN_IBAN`
- `MEEZAN_BRANCH`
- `MEEZAN_BRANCH_CODE`
- `JAZZCASH_MERCHANT_ID`
- `JAZZCASH_PASSWORD`
- `JAZZCASH_INTEGRITY_SALT`
- `JAZZCASH_API_URL`
- `EASYPAISA_STORE_ID`
- `EASYPAISA_ACCOUNT_NUM`
- `EASYPAISA_HASH_KEY`

---

## 💳 Payment Flows

### Meezan Bank (recommended for immediate launch)
- Manual transfer flow
- Donors receive bank details on the Donate page
- They upload a screenshot or receipt
- Admin verifies the payment in the dashboard

### JazzCash
- Connect with JazzCash merchant onboarding
- Add `JAZZCASH_MERCHANT_ID`, `JAZZCASH_PASSWORD`, and `JAZZCASH_INTEGRITY_SALT`
- The backend uses `backend/src/services/jazzcashService.js`
- Swap sandbox URL to production when ready

### EasyPaisa
- Onboard with EasyPaisa / Telenor Microfinance Bank
- Add `EASYPAISA_STORE_ID`, `EASYPAISA_ACCOUNT_NUM`, and `EASYPAISA_HASH_KEY`
- The integration is handled in `backend/src/services/easypaisaService.js`

> Note: Real JazzCash and EasyPaisa payments require valid merchant credentials. Use Meezan Bank for immediate donor acceptance during development.

---

## 🔐 Security Features

- Password hashing with bcrypt
- JWT-based admin authentication
- Helmet security headers
- Rate limiting on API endpoints
- File upload validation: image types only, max 5MB
- `.env` is ignored in git and never committed

---

## 🎯 Recommended Next Steps

- Deploy with HTTPS and a real domain
- Store receipts on AWS S3 or another cloud storage provider
- Add SMS / WhatsApp notifications for donors
- Improve admin UX with pagination and search
- Add campaign analytics and progress highlights

---

## 👤 Author

**Kashif Hafeez**

- ✉️ [kashif.hafeez.dev@gmail.com](mailto:kashif.hafeez.dev@gmail.com)
- 🌍 [Portfolio](https://kashifhafeez-portfolio1.vercel.app/)
- 🔗 [LinkedIn](https://linkedin.com/in/kashif-hafeez-545794330)
- 📸 [Instagram](https://www.instagram.com/i_kashiif?igsh=MTUwaTEzNTFocWs2eQ==)
- 👍 [Facebook](https://www.facebook.com/share/1AZ6rpfhxb/)

## 2025 Rizq. All rights reserved
