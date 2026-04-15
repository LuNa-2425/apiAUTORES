import app1 from "./src/app1.js";
import { conectarBD } from "./src/config/database.js";

conectarBD();

app1.listen(3000, ()=>{
    console.log(`Servidor rodando em http://localhost:3000`);
})
