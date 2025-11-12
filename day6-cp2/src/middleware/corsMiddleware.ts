import cors from "cors";

export const corsOptions = cors({
  origin: "http://localhost:3000",
  optionsSuccessStatus: 200,
});
