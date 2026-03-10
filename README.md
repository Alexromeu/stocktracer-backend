# stocktracer-backend

A Node.js backend service that provides stock market data retrieval for the StockTracer frontend.  
This project focuses on a clean API layer, predictable request handling, and a simple architecture for fetching and returning stock information.

---

## Features

- REST API for retrieving stock market data
- External API integration (fetching real‑time or near‑real‑time stock info)
- Input validation and error handling
- Clean separation of routes and controller logic
- Lightweight, dependency‑minimal design

---

## Project Structure

```text
.
├── src/
│   ├── routes/          # API route definitions
│   ├── controllers/     # Request handlers
│   ├── services/        # External API calls and business logic
│   ├── utils/           # Helpers (validation, formatting, etc.)
│   └── server.js        # App entry point
└── .env.example         # Environment variable template
```

## Tech Stack

- **Node.js**
- **Express**
- **Axios** (or native fetch, depending on your implementation)
- **dotenv** for environment configuration


---

## Setup

Install dependencies:

```sh
npm install
