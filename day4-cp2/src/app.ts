import express from "express";
import supplierRoutes from "./routes/supplierRoutes";
import { errorHandler } from "./middleware/erorHandler";

const app = express();

app.use(express.json());
app.use("/api", supplierRoutes);
app.use(errorHandler);

export default app;
