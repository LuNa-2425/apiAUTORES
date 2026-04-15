// import { text } from "express";
import mongoose from "mongoose";

const autor = new mongoose.Schema({
    nome: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true
    },
    bio: {
        type: String,
        required: false
    }
},
    {
        versionKey: false
    }
)

export default mongoose.model("Autor", autor)