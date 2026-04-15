import Postagem from "../models/Postagem.js";

export async function criarPostagem(req, res){
    const postagem = await Postagem.create(req.body);
    res.status(201).json(postagem);
}

export async function listarPostagem(req, res){
    const postagem = await Postagem.find();
    res.status(200).json(postagem);
}

export async function buscarPostagem(req, res){
    const postagem = await Postagem.findById(req.params.id);
    res.json(postagem);
}

export async function atualizarPostagem(req, res){
     const postagem = await Postagem.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }    
        );
        res.json(postagem)
}

export async function deletarPostagem(req, res){
     const postagem = await Postagem.findByIdAndDelete(
            req.params.id
        )
        if(!postagem){
            return res.status(404).
            json({message: "Postagem não encontrado"});
        }
        res.status(200).json({message: "Postagem deletada com sucesso"})
}