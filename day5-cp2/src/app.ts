import express from "express";
import dotenv from "dotenv";
import supplierRoutes from "./routes/suppliers";
import productRoutes from "./routes/product";
import userRoutes from "./routes/userRoutes"; // ✅ Tambahkan ini

dotenv.config();

const app = express();
app.use(express.json());

app.use("/suppliers", supplierRoutes);
app.use("/products", productRoutes);
app.use("/users", userRoutes); // ✅ Daftarkan router user

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
