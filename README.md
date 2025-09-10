# Dropick 🚖

A 3-tier ride-hailing app (Rapido-style) built with **React, Node.js, MongoDB, Docker & Nginx**.

## Features
- Login & Signup (JWT-based)
- Coupon Code `DROPIC500` → adds ₹500 to wallet
- User Dashboard (Balance, Trips, Recharges)
- Admin Dashboard (Manage Trips, Users)
- Trip Booking Flow (deducts balance)
- Seed Script (`npm run seed`) to create admin, sample users, trips

## Tech Stack
- **Frontend**: React + React Router + Axios
- **Backend**: Node.js + Express + Mongoose + JWT
- **Database**: MongoDB
- **Infra**: Docker Compose + Nginx reverse proxy

## Quick Start
```bash
docker compose up --build
docker exec -it dropick-backend npm run seed
