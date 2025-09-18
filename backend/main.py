from fastapi import FastAPI, HTTPException
from utils import fetch_repos, analyze_repos

app = FastAPI(title="GitHub Portfolio Analyzer")

@app.get("/")
def root():
    return {"message": "Welcome to GitHub Portfolio Analyzer API"}

@app.get("/analyze/{username}")
async def analyze(username: str):
    try:
        repos = await fetch_repos(username)
        analysis = analyze_repos(repos)
        return {"username": username, "analysis": analysis}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
