from flask import Flask, request, redirect, jsonify
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

CLIENT_ID = os.getenv("GITHUB_CLIENT_ID")
CLIENT_SECRET = os.getenv("GITHUB_CLIENT_SECRET")
FRONTEND_URL = os.getenv("FRONTEND_URL")


@app.route("/login")
def login():
    # Redirect user to GitHub OAuth page
    github_auth_url = f"https://github.com/login/oauth/authorize?client_id={CLIENT_ID}&scope=repo,user"
    return redirect(github_auth_url)


@app.route("/callback")
def callback():
    code = request.args.get("code")
    if not code:
        return "Error: no code received"

    # Exchange code for access token
    token_res = requests.post(
        "https://github.com/login/oauth/access_token",
        headers={"Accept": "application/json"},
        data={"client_id": CLIENT_ID, "client_secret": CLIENT_SECRET, "code": code},
    )
    token_json = token_res.json()
    access_token = token_json.get("access_token")
    if not access_token:
        return "Error getting access token"

    # Redirect to frontend with token
    return redirect(f"{FRONTEND_URL}?token={access_token}")


@app.route("/repos")
def get_repos():
    token = request.args.get("token")
    if not token:
        return jsonify({"error": "No token provided"}), 401

    headers = {"Authorization": f"token {token}"}
    res = requests.get("https://api.github.com/user/repos", headers=headers)
    if res.status_code != 200:
        return jsonify({"error": "Failed to fetch repos"}), res.status_code
    return jsonify(res.json())


if __name__ == "__main__":
    app.run(port=5000, debug=True)
