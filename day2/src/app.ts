import express from "express";
import productRoutes from "./routes/product-routes";
import userRoutes from "./routes/user-routes";
import postRoutes from "./routes/post-routes";

const app = express();
const PORT = 3002;

app.use(express.json());
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
