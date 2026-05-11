import express from "express";
import animalRoutes from "./routes/animalRoutes";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "API do BovData funcionando com sucesso."
  });
});

app.use("/animais", animalRoutes);

export default app;