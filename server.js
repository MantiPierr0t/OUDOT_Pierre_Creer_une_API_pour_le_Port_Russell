require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const path = require("path");
const swaggerUi = require("swagger-ui-express");

const authRoutes = require("./src/routes/authRoutes");
const catwayRoutes = require("./src/routes/catwayRoutes");
const reservationRoutes = require("./src/routes/reservationRoutes");
const userRoutes = require("./src/routes/userRoutes");
const { requireAuth } = require("./src/middleware/auth");
const swaggerDocument = require("./src/docs/swagger");

const app = express();
const PORT = process.env.PORT || 8080;
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 24) {
  console.error("SESSION_SECRET doit contenir au moins 24 caractères.");
  process.exit(1);
}
if (process.env.NODE_ENV === "production" && !process.env.MONGODB_URI) throw new Error("MONGODB_URI obligatoire en production.");
if (process.env.TRUST_PROXY === "1") app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  next();
});
app.use(express.json({ limit: "32kb" }));
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/port_russell"
  }),
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 1000 * 60 * 60 * 8
  }
}));

app.use(express.static(path.join(__dirname, "public")));

app.use("/api", authRoutes);
app.use("/api/catways", requireAuth, catwayRoutes);
app.use("/api/catways", requireAuth, reservationRoutes);
app.use("/api/users", requireAuth, userRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/api/health", (req, res) => {
  res.json({ message: "API Port Russell opérationnelle" });
});

app.get(["/", "/index.html"], (req, res) => {
  res.render("index", { title: "Port Russell | Connexion", year: new Date().getFullYear() });
});

const pages = { dashboard: "Tableau de bord", catways: "Catways", reservations: "Réservations", users: "Utilisateurs" };
for (const [page, label] of Object.entries(pages)) {
  app.get(`/${page}.html`, (req, res) => {
    if (!req.session.user) return res.redirect("/");
    res.set("Cache-Control", "no-store");
    res.render(page, {
      page, title: `${label} | Port Russell`, user: req.session.user,
      today: new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
    });
  });
}

app.use((req, res) => {
  res.status(404).json({ message: "Route introuvable." });
});

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.code === 11000 ? 409 : ["ValidationError", "CastError"].includes(err.name) ? 400 : err.status || 500;
  res.status(status).json({ message: status >= 500 ? "Une erreur interne est survenue." : status === 409 ? "Cette donnée existe déjà." : err.message });
});

mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/port_russell")
  .then(() => {
    console.log("Connexion à MongoDB réussie.");
    app.listen(PORT, () => console.log(`Serveur lancé : http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error("Impossible de se connecter à MongoDB :", error.message);
    process.exit(1);
  });
