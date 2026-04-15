import mongoose from "mongoose";

export function conectarBD(){
    mongoose.connect("mongodb://localhost:27017/autoresbd")
    .then(()=> console.log("MongoDB conectado")).catch(err=> console.error(err))
}