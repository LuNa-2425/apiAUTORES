import express from "express";
import autorRotas from "./routes/autorRotas.js";
import postagemRotas from "./routes/postagemRotas.js";

const app1 = express();
app1.use(express.json());

app1.use("/autores", autorRotas);
app1.use("/postagens", postagemRotas);

export default app1;