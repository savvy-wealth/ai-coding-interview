import { Router } from "express";
import { getActiveClients, getClientById } from "../db";

export const clientsRouter = Router();

// GET /api/clients — returns all active (non-deleted) clients
clientsRouter.get("/", (_req, res) => {
  const clients = getActiveClients();
  res.json({ clients });
});

// GET /api/clients/:id — returns a single client by ID
clientsRouter.get("/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid client ID" });
  }

  const client = getClientById(id);
  if (!client) {
    return res.status(404).json({ error: "Client not found" });
  }

  // Note: this returns the client even if deleted.
  // The caller decides how to handle that.
  res.json({ client });
});
