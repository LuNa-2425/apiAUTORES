import Autor from "../models/Autor.js";

export async function cadAutor(req, res){
    const autor = await Autor.create(req.body);
    res.status(201).json(autor);
}

export async function listarAutores(req,res){
    const autores = await Autor.find();
    res.json(autores);
}

export async function buscarAutor(req, res){
     const autor = await Autor.findById(req.params.id);
     res.json(autor);
}

export async function atualizarAutor(req,res){
    const autor = await Autor.findByIdAndUpdate(
        req.params.id,
        req.body,{ new: true }
    );
    res.json(autor)
}

export async function deletarAutor(req, res){
    const autor = await Autor.findByIdAndDelete(
        req.params.id
    )
    if(!autor){
        return res.status(404).json({message: "Autor não encontrado"})
    }
    res.status(200).json({message: "Autor deletado com sucesso"})
}