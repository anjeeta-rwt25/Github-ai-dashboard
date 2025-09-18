import express from "express";
import axios from "axios";
import jwt from "jsonwebtoken";

const router = express.Router();
const { GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, GITHUB_REDIRECT_URI, JWT_SECRET } = process.env;

// OAuth callback
router.get("/github/callback", async (req, res) => {
  const code = req.query.code;
  if (!code) return res.status(400).send("Code missing");

  try {
    const tokenRes = await axios.post(
      "https://github.com/login/oauth/access_token",
      {
        client_id: GITHUB_CLIENT_ID,
        client_secret: GITHUB_CLIENT_SECRET,
        code,
        redirect_uri: GITHUB_REDIRECT_URI,
      },
      { headers: { Accept: "application/json" } }
    );

    const accessToken = tokenRes.data.access_token;
    const userRes = await axios.get("https://api.github.com/user", {
      headers: { Authorization: `token ${accessToken}` },
    });

    const token = jwt.sign({ id: userRes.data.id }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ token, user: userRes.data });
  } catch (err) {
    console.error(err);
    res.status(500).send("GitHub login failed");
  }
});

export default router;
