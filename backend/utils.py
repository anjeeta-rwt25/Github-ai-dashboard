import httpx

GITHUB_API = "https://api.github.com"

async def fetch_repos(username: str):
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{GITHUB_API}/users/{username}/repos")
        response.raise_for_status()
        return response.json()

def analyze_repos(repos):
    if not repos:
        return {"error": "No repositories found"}

    language_count = {}
    stars = 0
    forks = 0

    for repo in repos:
        lang = repo.get("language")
        if lang:
            language_count[lang] = language_count.get(lang, 0) + 1
        stars += repo.get("stargazers_count", 0)
        forks += repo.get("forks_count", 0)

    # Suggestions
    suggestions = []
    if stars < 5:
        suggestions.append("Work on building more impactful projects (stars < 5).")
    if "Python" not in language_count:
        suggestions.append("Try showcasing a Python project.")
    if len(language_count) < 2:
        suggestions.append("Diversify your portfolio with more languages.")

    return {
        "repo_count": len(repos),
        "languages": language_count,
        "total_stars": stars,
        "total_forks": forks,
        "suggestions": suggestions,
    }
