const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const users = []; 
const SECRET_KEY = "mysecret";


app.post("/signup", async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  users.push({ username, password: hashed });
  res.json({ msg: "Signup successful!" });
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);
  if (!user) return res.status(400).json({ msg: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ msg: "Wrong password" });

  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: "1h" });
  res.json({ token });
});


app.get("/secret", (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ msg: "No token" });

  try {
    const token = auth.split(" ")[1];
    const decoded = jwt.verify(token, SECRET_KEY);
    res.json({ msg: `Hello ${decoded.username}, this is secret data!` });
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
});

app.listen(5000, () =>
  console.log("✅ Server running at http://localhost:5000")
);
