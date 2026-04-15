import Router from "express";
import { cadAutor, listarAutores, buscarAutor, atualizarAutor, deletarAutor  
 } from "../controllers/autorController.js";


 const router = Router();

 router.post("/", cadAutor);
 router.get("/", listarAutores);
 router.get("/:id", buscarAutor);
 router.put("/:id", atualizarAutor);
 router.delete("/:id", deletarAutor);


 export default router;
 