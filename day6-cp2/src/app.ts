import express from "express";
import session from "express-session";
import cookieParser from "cookie-parser";
import { corsOptions } from "./middleware/corsMiddleware";
import { limiter } from "./middleware/rateMiddleware";
import productRoutes from "./routes/producRoutes";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use(corsOptions);
app.use(limiter);
app.use(cookieParser());
app.use(
  session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  })
);

app.use("/products", productRoutes);

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
