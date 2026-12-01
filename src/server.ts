import express from "express";
import path from "path";

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(express.json());
app.use("/dist", express.static(path.join(__dirname, "..", "dist")));
app.use(express.static(path.join(__dirname, "..")));

app.post("/api/login", (request, response) => {
  const { username, password } = request.body as {
    username?: string;
    password?: string;
  };

  if (!username || !password) {
    response.status(400).json({ message: "Le nom d'usager et le mot de passe sont requis." });
    return;
  }

  response.json({ message: `Bienvenue, ${username} !` });
});

app.listen(port, () => {
  console.log(`AminaStore disponible sur http://localhost:${port}`);
});
