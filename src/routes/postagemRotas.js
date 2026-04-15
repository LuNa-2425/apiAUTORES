import { Router } from "express";
import { criarPostagem, listarPostagem, buscarPostagem, atualizarPostagem, deletarPostagem, listarPostagensPorAutor } from "../controllers/postagemController.js";

const router = Router();

 router.post("/", criarPostagem);
 router.get("/", listarPostagem);
 router.get("/autor/:autorId", listarPostagensPorAutor);
 router.get("/:id", buscarPostagem);
 router.put("/:id", atualizarPostagem);
 router.delete("/:id", deletarPostagem);

 export default router;