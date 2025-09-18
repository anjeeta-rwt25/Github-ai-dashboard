import express from "express";
import axios from "axios";

const router = express.Router();

router.get("/user/:username", async (req, res) => {
  const username = req.params.username;
  try {
    const userRes = await axios.get(`https://api.github.com/users/${username}`);
    res.json(userRes.data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

router.get("/repos/:username", async (req, res) => {
  const username = req.params.username;
  try {
    const reposRes = await axios.get(`https://api.github.com/users/${username}/repos?per_page=100`);
    const repos = reposRes.data;

    // Languages usage
    const langCount = {};
    repos.forEach(repo => {
      if (repo.language) langCount[repo.language] = (langCount[repo.language] || 0) + 1;
    });

    // Most active repos (by commits not fetched, so use forks+stars)
    const activeRepos = repos.sort((a,b) => (b.stargazers_count + b.forks_count) - (a.stargazers_count + a.forks_count)).slice(0,5);

    // Most popular repos (by stars)
    const popularRepos = repos.sort((a,b) => b.stargazers_count - a.stargazers_count).slice(0,5);

    res.json({ repos, langCount, activeRepos, popularRepos });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch repos" });
  }
});

export default router;
