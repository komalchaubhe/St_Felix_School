# St. Felix School Website

A comprehensive school management website built with Next.js 14, Tailwind CSS, MongoDB, and NextAuth.

## Features

- **Authentication**: Google OAuth for students/teachers, email/password for admins
- **Role-based Access**: Admin, Teacher, Student roles with protected routes
- **Classes Management**: 20 classes (1-10 with A & B sections) with full management
- **Teacher & Staff Management**: Directory and profiles with admin CRUD
- **Admission System**: Online admission forms with admin review
- **Events Management**: Event creation and display
- **History & Principal Profile**: School history timeline and principal information

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file with the following variables:
```
MONGODB_URI=your-mongodb-connection-string
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@stfelixschool.com
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Admin Credentials

Create an admin user through MongoDB or use the seed script (if provided).

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- MongoDB with Mongoose
- NextAuth.js
- Nodemailer
- Framer Motion

