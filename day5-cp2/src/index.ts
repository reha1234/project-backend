import express from "express";
import dotenv from "dotenv";
import supplierRoutes from "./routes/suppliers";
import productRoutes from "./routes/product";

dotenv.config();

const app = express();
app.use(express.json());

app.use("/suppliers", supplierRoutes);
app.use("/products", productRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
