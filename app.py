from flask import Flask, render_template, request, jsonify
import sqlite3, uuid, os
from datetime import datetime

app = Flask(__name__)
DB = os.path.join(os.path.dirname(__file__), "helphalo.db")

def db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with db() as con:
        con.execute("""
        CREATE TABLE IF NOT EXISTS requests (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ticket TEXT UNIQUE,
            category TEXT,
            message TEXT,
            zone TEXT,
            priority TEXT,
            status TEXT DEFAULT 'Open',
            created_at TEXT
        )
        """)

def classify(category, message):
    text = (category + " " + message).lower()
    urgent_words = ["chest pain", "unconscious", "bleeding", "cannot breathe",
                    "not breathing", "severe", "collapsed"]
    if category.lower() == "medical" or any(w in text for w in urgent_words):
        return "High"
    if category.lower() in ["lost person", "safety"]:
        return "Medium"
    return "Normal"

init_db()

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/requests", methods=["GET", "POST"])
def requests_api():
    if request.method == "POST":
        data = request.get_json(force=True)
        category = data.get("category", "Other").strip()
        message = data.get("message", "").strip()
        zone = data.get("zone", "").strip()
        if not message or not zone:
            return jsonify({"error": "Please enter a description and select a zone."}), 400
        ticket = "HH-" + uuid.uuid4().hex[:6].upper()
        priority = classify(category, message)
        with db() as con:
            con.execute(
                "INSERT INTO requests(ticket,category,message,zone,priority,status,created_at) VALUES(?,?,?,?,?,'Open',?)",
                (ticket, category, message, zone, priority, datetime.now().strftime("%Y-%m-%d %H:%M"))
            )
        return jsonify({"ticket": ticket, "priority": priority})
    with db() as con:
        rows = con.execute("SELECT * FROM requests ORDER BY id DESC").fetchall()
    return jsonify([dict(r) for r in rows])

@app.route("/api/requests/<int:req_id>", methods=["PATCH"])
def update_request(req_id):
    data = request.get_json(force=True)
    status = data.get("status")
    if status not in ["Accepted", "Completed", "Open"]:
        return jsonify({"error": "Invalid status"}), 400
    with db() as con:
        cur = con.execute("UPDATE requests SET status=? WHERE id=?", (status, req_id))
        if cur.rowcount == 0:
            return jsonify({"error": "Request not found"}), 404
    return jsonify({"ok": True})

@app.route("/health")
def health():
    return jsonify({"status": "HelpHalo running"})

if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=True)
