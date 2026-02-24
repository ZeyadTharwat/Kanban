import express, { Request, Response } from "express";
import cors from "cors";
import routes from "./routes";
import notFound from "./middleware/notFound";
import errorHandler from "./middleware/errorHandler";

const app = express();
app.use(cors());

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "API is running ✅" });
});

app.get("/api", (_req: Request, res: Response) => {
  res.json({ message: "API is running ✅" });
});

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
