import express from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth";
import cors from "cors";
import prisma from "./lib/prisma";
import matchRoute from "./routes/matchRoute";
import chatRoute from "./routes/chatRoute";

const app = express();

// 1. CORS — must be first
const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(
  cors({
    origin: frontendUrl,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Cookie"],
    credentials: true,
  })
);

// 2. Better-auth MUST come BEFORE express.json() — it parses its own body
app.use("/api/auth", toNodeHandler(auth));

// 3. JSON body parser for all other routes
app.use(express.json());

// 4. Request logger
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.path} | cookie: ${req.headers.cookie ? "present" : "absent"}`);
  next();
});

// 5. Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "University Management API" });
});

// Helper to get session from Express request headers in Better-Auth
const getBetterAuthSession = async (req: express.Request) => {
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value) {
      if (Array.isArray(value)) {
        value.forEach(v => headers.append(key, v));
      } else {
        headers.set(key, value);
      }
    }
  }
  return auth.api.getSession({ headers });
};

// GET user matriculation marks
app.get("/api/user/marks", async (req, res) => {
  try {
    const session = await getBetterAuthSession(req);
    if (!session || !session.user) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const userId = session.user.id;
    const dbUser = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        englishMark: true,
        mathMark: true,
        physicsMark: true,
        chemistryMark: true,
      },
    });

    if (!dbUser) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    res.json({
      marks: {
        english: dbUser.englishMark,
        math: dbUser.mathMark,
        physics: dbUser.physicsMark,
        chemistry: dbUser.chemistryMark,
      },
    });
  } catch (error) {
    console.error("Failed to fetch marks:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

const parseOptionalMark = (value: unknown): { valid: true; value: number | null } | { valid: false } => {
  if (value === undefined || value === null) {
    return { valid: true, value: null };
  }
  if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 100) {
    return { valid: false };
  }
  return { valid: true, value };
};

// POST user matriculation marks
app.post("/api/user/marks", async (req, res) => {
  try {
    const session = await getBetterAuthSession(req);
    if (!session || !session.user) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    const { english, math, physics, chemistry } = req.body ?? {};
    const parsedEnglish = parseOptionalMark(english);
    const parsedMath = parseOptionalMark(math);
    const parsedPhysics = parseOptionalMark(physics);
    const parsedChemistry = parseOptionalMark(chemistry);

    if (!parsedEnglish.valid || !parsedMath.valid || !parsedPhysics.valid || !parsedChemistry.valid) {
      res.status(400).json({ error: "Marks must be integers between 0 and 100, or null." });
      return;
    }

    const userId = session.user.id;

    await prisma.user.update({
      where: { id: userId },
      data: {
        englishMark: parsedEnglish.value,
        mathMark: parsedMath.value,
        physicsMark: parsedPhysics.value,
        chemistryMark: parsedChemistry.value,
      },
    });

    res.json({ status: "success" });
  } catch (error) {
    console.error("Failed to save marks:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Matchmaking Recommendations & AI Mentor Chat Routes
app.use("/api", matchRoute);
app.use("/api", chatRoute);

// 6. 404 fallback
app.use((req: express.Request, res: express.Response) => {
  console.warn(`[404] ${req.method} ${req.path}`);
  res.status(404).json({ error: "Route not found", path: req.path });
});

export default app;
