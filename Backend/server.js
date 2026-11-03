import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { Server } from "socket.io";
import { YSocketIO } from "y-socket.io/dist/server";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicPath = path.join(__dirname, "public");

const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "connect-src 'self' http://localhost:3000 ws://localhost:3000 http://localhost:5173 ws://localhost:5173 https: wss:",
  "img-src 'self' data: blob:",
  "worker-src 'self' blob:",
].join("; ");

const app = express();

app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", contentSecurityPolicy);
  next();
});

app.use(express.static(publicPath));

const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const ySocketIO = new YSocketIO(io);
ySocketIO.initialize();
const port = process.env.PORT || 3000;

app.get("/health", (req, res) => {
  res.status(200).json({
    message: "ok",
    success: true,
  });
});

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

httpServer.listen(port, "0.0.0.0", () => {
  console.log(`Server is running at port ${port}.`);
});
