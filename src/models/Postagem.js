import mongoose, { Mongoose, version } from "mongoose";

const postagem = new mongoose.Schema({
    titulo:{
        type: String,
        required: true,
    },
    conteudo:{
        type: String,
        required: true
    },
    data:{
        type: Date,
        required: true
    },
    // autor:{
    //    type: mongoose.Schema.Types.ObjectId(),
    //    required: true
    // }
    autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Autor",
    required: true
}
},
    {
        versionKey: false
    }
)

export default mongoose.model("Postagem", postagem)