import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const db = new pg.Client({
  host: "localhost",
  database: "ApplicationDB", 
  user: "postgres",
  password: "1516dinesh",
  port: 5432
});

db.connect();
db.on("error", (err) => {
  console.error("Database connection error:", err);
  db.end();
}); 

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("home.ejs");
});

app.get("/login", (req, res) => {
  res.render("login.ejs");
});

app.get("/register", (req, res) => {
  res.render("register.ejs");
});

app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  console.log(`registerUsername: ${username}, registerPassword: ${password}`);
  try{

    const regirterUser = await db.query(
      "INSERT INTO users (username, password) VALUES ($1, $2)",
      [username, password]
    );

      console.log("User registered successfully.");
      res.redirect("/login");

} catch (error) {
  console.error("Error registering user:", error.detail);
  res.redirect("/register");
}
});

app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  console.log(`loginUsername: ${username}, loginPassword: ${password}`);
  const chekingUser = await db.query(
    "SELECT * FROM users WHERE username = $1 AND password = $2",
    [username, password]
  );

    if (chekingUser.rows.length > 0) {
      console.log("User found, redirecting to secrets page.");
      res.render("./secrets");
    }
    else{
      console.log("User not found, redirecting to login page.");
      res.redirect("/login");
    }
  
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
