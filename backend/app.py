import os
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRONTEND_DIR = os.path.join(BASE_DIR, "frontend")

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.route("/style.css")
def style():
    return send_from_directory(FRONTEND_DIR, "style.css")


@app.route("/app.js")
def javascript():
    return send_from_directory(FRONTEND_DIR, "app.js")


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json(silent=True) or {}
    message = data.get("message", "").strip()

    if not message:
        return jsonify({
            "error": "Mensagem vazia."
        }), 400

    text = message.lower()

    if "olá" in text or "oi" in text:
        response = "Olá! 👋 Eu sou a THEUSIN AI. Como posso ajudar?"

    elif "quem é você" in text or "quem é vc" in text:
        response = (
            "Eu sou a THEUSIN AI, uma inteligência artificial "
            "que está sendo desenvolvida."
        )

    elif "capital do brasil" in text:
        response = "A capital do Brasil é Brasília. 🇧🇷"

    elif "minecraft" in text:
        response = (
            "Minecraft é um jogo de construção e exploração "
            "com mundos gerados proceduralmente."
        )

    elif "theusin" in text:
        response = (
            "THEUSIN AI é o projeto desta plataforma. "
            "O sistema ainda está em desenvolvimento."
        )

    else:
        response = (
            "Recebi sua mensagem: "
            f'"{message}"\n\n'
            "Minha inteligência completa ainda está em desenvolvimento."
        )

    return jsonify({
        "response": response
    })


@app.route("/api/status", methods=["GET"])
def status():
    return jsonify({
        "status": "online",
        "ai": "development"
    })


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))

    app.run(
        host="0.0.0.0",
        port=port,
        debug=False
    )
