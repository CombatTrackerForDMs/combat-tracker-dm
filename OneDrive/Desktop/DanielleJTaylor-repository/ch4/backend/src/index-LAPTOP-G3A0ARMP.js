import "dotenv/config";
import app from "./app.js";
import { initDb } from "./db/init.js";

const port = process.env.PORT || 3001;

try {
  await initDb(process.env.MONGODB_URL);
} catch (err) {
  console.error("⚠️ DB connect failed:", err.message);
}

app.listen(port, () => {
  console.log(`🌐 API on http://localhost:${port}`);
});
