# STMIS Full-Stack (Express + MySQL + Multer + Nodemailer + React + Tailwind)

## Backend (server)
### Setup
```bash
cd server
npm install
cp .env.example .env
# edit .env with your MySQL and SMTP (Gmail app password) details
npm run dev
# server at http://localhost:4000/api
```

### MySQL Table
```sql
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  phone VARCHAR(30),
  avatar_path VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### API Endpoints
- `POST /api/users` (multipart/form-data: name, email, phone, avatar)
- `GET /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id` (multipart/form-data; fields optional; avatar optional)
- `DELETE /api/users/:id`
- Static files for uploads: `GET /uploads/<filename>`

### Email
- Uses Nodemailer with SMTP credentials from `.env`
- Sends "Registration Successful" email on POST /api/users

## Frontend (client)
```bash
cd client
npm install
npm run dev
# open http://localhost:5173
```

Update API base URL in `client/src/api.js` if you deploy the server.

## Deployment (quick tips)
- **Backend**: Render or Railway (Node), set environment variables, enable build command `npm install` and start command `node server.js`. For Multer local storage, note that instances may have ephemeral disks—prefer object storage (S3) for production.
- **Frontend**: Netlify or Vercel. Set `npm run build` as build command, `dist` as publish dir.
