import express from "express";
import router from "./routes/post-route";
import productRouter from "./routes/product-route";
import orderRouter from "./routes/order-route";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Blog + Product + Order API is running 🚀");
});

app.use("/api/v1/posts", router);
app.use("/api/v1/products", productRouter);
app.use("/api/v1/orders", orderRouter);

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});

export default app;
