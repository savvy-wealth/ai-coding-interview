import express from "express";
import cors from "cors";
import { clientsRouter } from "./routes/clients";
import { activitiesRouter } from "./routes/activities";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use("/api/clients", clientsRouter);
app.use("/api/activities", activitiesRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export { app };
