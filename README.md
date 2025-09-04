# Realtime Market Heatmap Dashboard

[![FastAPI](https://img.shields.io/badge/FastAPI-005571?logo=fastapi)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![WebSockets](https://img.shields.io/badge/WebSockets-008080)](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A full-stack application that provides a **real-time market heatmap** with multiple views including **Order Book, Portfolio, Sector Performance, and News**.  
Built with **FastAPI (backend)**, **WebSockets**, **PostgreSQL**, and **React + Recharts (frontend)**.

---

## 🚀 Features
- **Realtime WebSocket updates** from backend to frontend
- **Order Book Treemap** – displays stock order book aggregated by index & symbol
- **Portfolio Treemap** – visualizes client holdings with profit/loss coloring
- **Sector Treemap** – compares performance of market sectors
- **News Feed** – displays live market news per symbol & index
- **Tabbed UI** – switch between Order Book, Portfolio, Sector, and News views
- **Color-coded Treemap**:
  - 🟢 Green → Positive value
  - 🔴 Red → Negative value
  - 🟢 Portfolio PnL → Profit, 🔴 → Loss

---

## 📂 Project Structure

project-root/
│
├── backend/
│ ├── main.py # FastAPI entrypoint
│ ├── websocket.py # WebSocket handlers
│ ├── models.py # Database models (symbols, orders, news, sectors, portfolio)
│ ├── services/ # Business logic (order aggregation, sector perf, etc.)
│ └── requirements.txt # Backend dependencies
│
├── frontend/
│ ├── src/
│ │ ├── Dashboard.jsx # Main React dashboard component
│ │ └── api/ # API/WebSocket utils
│ ├── package.json # Frontend dependencies
│ └── tailwind.config.js # TailwindCSS config
│
└── README.md



---

## ⚙️ Backend Setup

### 1. Create Python Environment
```bash
cd backend
python -m venv venv
source venv/bin/activate   # (Linux/Mac)
venv\Scripts\activate      # (Windows)


### 2. Install Dependencies

pip install -r requirements.txt


### 3. Run FastAPI Server


uvicorn main:app --reload --port 8005


Backend will be available at:
👉 http://localhost:8005
👉 WebSocket: ws://localhost:8005/ws/heatmap

🎨 Frontend Setup

cd frontend
npm install


### 1. Install Node Modules

cd frontend
npm install


### 2. Run React Dev Server

npm run dev

Frontend will be available at:

👉 http://localhost:5173

🔗 WebSocket Message Format

The backend sends updates in the following format:

{
  "type": "order_book" | "portfolio" | "sector" | "news",
  "data": { ... }
}


Order Book Example

{
  "type": "order_book",
  "data": {
    "DSEX": { "AAPL": [{ "size": 120 }, { "size": 80 }] },
    "DS30": { "MSFT": [{ "size": 150 }] }
  }
}

Portfolio Example

{
  "type": "portfolio",
  "data": {
    "DSEX": { "AAPL": 500, "GOOG": -200 },
    "DS30": { "MSFT": 300 }
  }
}


Sector Example
{
  "type": "sector",
  "data": { "Tech": 150, "Finance": -50, "Energy": 75 }
}


News Example
{
  "type": "news",
  "data": [
    { "symbol": "AAPL", "index": "DSEX", "title": "Apple launches new product", "time": "12:30" }
  ]
}


📊 Treemap Colors

Order Book: Light green blocks (#82ca9d)

Portfolio:

Green (#4caf50) → Profit

Red (#f44336) → Loss

Sector:

Green → Positive

Red → Negative



📝 To-Do

 Add authentication for portfolio view

 Store historical sector performance in DB

 Deploy backend & frontend with Docker Compose

 Add tests for backend services



 👨‍💻 Author

Developed by Saiful Islam – OMS R&D, Full-Stack Engineer



📜 License

MIT License – feel free to use and extend

---

Do you want me to also include a **Docker Compose setup** (for backend + frontend) in the README?

