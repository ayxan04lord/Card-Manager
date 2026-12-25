# 💳 Card Manager API

A RESTful API built with **Node.js** and **Express** for managing card records — complete with a live dashboard UI.

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat&logo=express&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue?style=flat)

---

## ✨ Features

- 🔁 Full **CRUD** operations via REST API
- 🎨 Clean **dark-theme dashboard** UI served from the same server
- 📋 Live card listing with add & delete from the browser
- ⚡ Zero-dependency frontend — plain HTML, CSS, JS
- 🗂️ Clean project structure with separated routes and data layers

---

## 📁 Project Structure

```
card-manager-api/
├── public/
│   ├── index.html      # Dashboard UI
│   ├── style.css       # Dark theme styles
│   └── app.js          # Frontend logic (fetch API calls)
├── src/
│   ├── routes.js       # Express route handlers
│   └── data.js         # In-memory data store
├── server.js           # App entry point
└── package.json
```

---

## 🚀 Getting Started

**1. Clone the repository**
```bash
git clone https://github.com/your-username/card-manager-api.git
cd card-manager-api
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the server**
```bash
node server.js
```

**4. Open in browser**
```
http://localhost:3000
```

---

## 📡 API Reference

Base URL: `http://localhost:3000/api`

| Method   | Endpoint        | Description          |
|----------|-----------------|----------------------|
| `GET`    | `/cards`        | Get all cards        |
| `GET`    | `/cards/:id`    | Get card by ID       |
| `POST`   | `/cards`        | Create a new card    |
| `PUT`    | `/cards/:id`    | Update a card        |
| `DELETE` | `/cards/:id`    | Delete a card        |

### Example Requests

**GET all cards**
```bash
curl http://localhost:3000/api/cards
```

**GET single card**
```bash
curl http://localhost:3000/api/cards/1
```

**POST — create card**
```bash
curl -X POST http://localhost:3000/api/cards \
  -H "Content-Type: application/json" \
  -d '{"holder":"John Doe","number":"1234-5678-9012-3456","type":"Visa","balance":500}'
```

**DELETE a card**
```bash
curl -X DELETE http://localhost:3000/api/cards/1
```

### Example Response

```json
{
  "success": true,
  "data": {
    "id": 1,
    "holder": "Ayxan Məmmədov",
    "number": "1111-2222-3333-4444",
    "type": "Visa",
    "balance": 1250.00
  }
}
```

---

## 🛠️ Tech Stack

| Layer    | Technology |
|----------|------------|
| Runtime  | Node.js    |
| Framework| Express.js |
| Frontend | HTML / CSS / Vanilla JS |
| Data     | In-memory (array) |

---

## 📌 Notes

- Data is stored **in-memory** — it resets on server restart. This is intentional for a demo/portfolio project.
- To persist data, the `src/data.js` store can be swapped out for a database (MongoDB, SQLite, etc.) without changing the route logic.

---

## 📄 License

ISC © [Your Name](https://github.com/your-username)
