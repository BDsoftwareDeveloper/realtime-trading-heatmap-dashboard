from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import asyncio, random, json
from random import randint, uniform
from datetime import datetime

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- History setup ---
HISTORY_LIMIT = 50
history = {"order_book": [], "portfolio": [], "sector": [], "news": []}

async def add_to_history(msg):
    h = history[msg["type"]]
    h.append(msg)
    if len(h) > HISTORY_LIMIT:
        h.pop(0)

# --- Dynamic symbols per index type ---
index_symbols = {
    "DSEX": ["AAPL", "GOOG", "MSFT"],
    "DS30": ["FB", "AMZN", "TSLA"],
    "DSES": ["NFLX", "NVDA", "ADBE"],
}

sectors = ["Finance", "Tech", "Energy"]

# --- Generators ---
async def generate_order_book():
    while True:
        data = {}
        for index_type, symbols in index_symbols.items():
            data[index_type] = {}
            for sym in symbols:
                data[index_type][sym] = [
                    {"price": round(uniform(99, 101), 2), "size": randint(50, 500)}
                    for _ in range(5)
                ]
        msg = {"type": "order_book", "data": data}
        await add_to_history(msg)
        yield msg
        await asyncio.sleep(1)

async def generate_portfolio():
    while True:
        data = {}
        for index_type, symbols in index_symbols.items():
            data[index_type] = {sym: randint(-1000, 1000) for sym in symbols}
        msg = {"type": "portfolio", "data": data}
        await add_to_history(msg)
        yield msg
        await asyncio.sleep(2)

async def generate_sector():
    while True:
        data = {sec: randint(-50, 50) for sec in sectors}
        msg = {"type": "sector", "data": data}
        await add_to_history(msg)
        yield msg
        await asyncio.sleep(3)

async def generate_news():
    news_types = ["Dividend", "EPS", "Announcement"]
    while True:
        data = []
        for index_type, symbols in index_symbols.items():
            for sym in symbols:
                if random.random() > 0.7:  # some symbols get news
                    data.append({
                        "index": index_type,
                        "symbol": sym,
                        "title": f"{random.choice(news_types)} released",
                        "type": random.choice(news_types),
                        "time": datetime.now().strftime("%H:%M:%S")
                    })
        msg = {"type": "news", "data": data}
        await add_to_history(msg)
        yield msg
        await asyncio.sleep(5)

# --- WebSocket endpoint ---
@app.websocket("/ws/heatmap")
async def heatmap_ws(ws: WebSocket):
    await ws.accept()
    tasks = [generate_order_book(), generate_portfolio(), generate_sector(), generate_news()]

    try:
        while True:
            for gen in tasks:
                try:
                    data = await gen.__anext__()
                    await ws.send_text(json.dumps(data))
                except StopAsyncIteration:
                    continue
    except WebSocketDisconnect:
        print("Client disconnected, stopping heatmap stream.")

# --- REST endpoint for history ---
@app.get("/history/{type_name}")
async def get_history(type_name: str):
    return history.get(type_name, [])
