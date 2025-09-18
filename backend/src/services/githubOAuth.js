const passport = require("passport");
const GitHubStrategy = require("passport-github2").Strategy;
const jwt = require("jsonwebtoken");

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: "http://localhost:4000/auth/github/callback",
    },
    function (accessToken, refreshToken, profile, done) {
      // Create a JWT to send to frontend
      const token = jwt.sign(
        { id: profile.id, username: profile.username },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );
      return done(null, { profile, token });
    }
  )
);
