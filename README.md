# 🗳️ Poll Voting Platform (Full Stack)

A full-stack serverless voting system built with React (Frontend) and AWS Lambda + DynamoDB (Backend).

Users can:
- Create polls
- Vote in real time
- View live results
- Generate QR code to share polls
- Send results via email

---

# Architecture

- Frontend: React + Vite
- Backend: AWS Lambda (Node.js)
- Database: AWS DynamoDB
- API: AWS API Gateway (HTTP API)
- Email Service: Nodemailer (SMTP)
- QR Code: qrcode library

---

# 🛠️ Backend Features

- Create Poll API
- Get Poll API
- Vote API
- Results API
- QR Code Generation API
- Send Email with results

---

#  Setup Instructions

## 1- Clone repository

```bash
git clone GITHUB_REPO_LINK
```

## 2- Install backend dependencies

```bash
npm install
```

---

# ⚙️ Environment Variables

Create a `.env` file:

``
look at the .env.example
--

#  Deploy (Serverless)

```bash
serverless deploy
```

---

# 🌐 API Endpoints

## Polls

- `POST /polls` → Create poll
- `GET /polls/{id}` → Get poll
- `POST /polls/{id}/vote` → Vote
- `GET /polls/{id}/results` → Get results
- `GET /polls/{id}/qr` → Generate QR code

## Email

- `POST /send-email` → Send results via email

---

# 💻 Frontend URL

```
http://poll-app-123.s3-website.eu-north-1.amazonaws.com/
```

---

# 🔗 Backend API URL

```
https://qptplbl5ne.execute-api.eu-north-1.amazonaws.com
```

---

# ⚠️ Security Note

- Do NOT expose SMTP password or secrets in public repos
- Use `.env` for sensitive variables

---

