import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json([
    {
      id: 1,
      identificacao: "BOV-001",
      tipo: "Leite",
      sexo: "Fêmea",
      status: "Ativo"
    },
    {
      id: 2,
      identificacao: "BOV-002",
      tipo: "Corte",
      sexo: "Macho",
      status: "Ativo"
    }
  ]);
});

router.post("/", (req, res) => {
  const novoAnimal = req.body;

  res.status(201).json({
    message: "Animal cadastrado com sucesso.",
    animal: novoAnimal
  });
});

export default router;