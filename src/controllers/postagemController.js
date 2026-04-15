import Postagem from "../models/Postagem.js";
import Autor from "../models/Autor.js";

export async function criarPostagem(req, res) {
    try {
        const { autor } = req.body;
        const autorExiste = await Autor.findById(autor);
        if (!autorExiste) {
            return res.status(404).json({ message: "Autor não encontrado" });
        }

        const postagem = await Postagem.create(req.body);
        return res.status(201).json(postagem);

    } catch (error) {
        return res.status(500).json({ message: "Erro ao criar postagem", error });
    }
}

export async function listarPostagem(req, res) {
    try {
        const postagem = await Postagem.find().populate("autor");
        return res.status(200).json(postagem);

    } catch (error) {
        return res.status(500).json({ message: "Erro ao listar postagens", error });
    }
}

export async function listarPostagensPorAutor(req, res) {
    try {
        const { autorId } = req.params;

        const autorExiste = await Autor.findById(autorId);

        if (!autorExiste) {
            return res.status(404).json({ message: "Autor não encontrado" });
        }

        const postagens = await Postagem.find({ autor: autorId }).populate("autor");

        return res.status(200).json(postagens);

    } catch (error) {
        return res.status(500).json({ message: "Erro ao listar postagens por autor", error });
    }
}

export async function buscarPostagem(req, res) {
    try {
        const postagem = await Postagem.findById(req.params.id).populate("autor");

        if (!postagem) {
            return res.status(404).json({ message: "Postagem não encontrada" });
        }

        return res.status(200).json(postagem);

    } catch (error) {
        return res.status(500).json({ message: "Erro ao buscar postagem", error });
    }
}

export async function atualizarPostagem(req, res) {
    try {
        const postagem = await Postagem.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!postagem) {
            return res.status(404).json({ message: "Postagem não encontrada" });
        }

        return res.status(200).json(postagem);

    } catch (error) {
        return res.status(500).json({ message: "Erro ao atualizar postagem", error });
    }
}

export async function deletarPostagem(req, res) {
    try {
        const postagem = await Postagem.findByIdAndDelete(req.params.id);

        if (!postagem) {
            return res.status(404).json({ message: "Postagem não encontrada" });
        }

        return res.status(200).json({ message: "Postagem deletada com sucesso" });

    } catch (error) {
        return res.status(500).json({ message: "Erro ao deletar postagem", error });
    }
}


// Este aqruivo em específico teve bastante ajuda de IA, abaixo comentário (gerado pela mesma) com as correções e modificações do meu código inicial:
/*
📘 Explicações acadêmicas das alterações
🧩 1. Validação do autor na criação

Foi adicionada uma verificação antes da criação da postagem para garantir que o autor informado existe no banco de dados. Isso evita integridade inválida de relacionamento entre coleções.

🧩 2. Uso de populate("autor")

Nas funções de listagem e busca, foi adicionado o populate, que permite substituir o _id do autor pelos dados completos do documento relacionado. Isso melhora a legibilidade e utilidade da resposta da API.

🧩 3. Correção dos status HTTP
201 foi mantido apenas para criação (correto)
200 passou a ser usado para consultas e listagens

Isso segue o padrão RESTful correto de respostas HTTP.

🧩 4. Tratamento de erros com try/catch

Foi adicionado tratamento global de erros em todas as funções para evitar falhas não tratadas na API, garantindo maior robustez e confiabilidade do sistema.

🧩 5. Validação de existência antes de operações

Antes de atualizar, buscar ou deletar, agora há verificação se o documento existe no banco. Isso evita retornos inválidos (null) e melhora a consistência da API.

Isso garante coerência com o domínio da aplicação.

🧠 Resultado final

Com essas alterações, sua API agora:

Mantém integridade entre Postagem e Autor
Segue padrão REST corretamente
Trata erros adequadamente
Retorna dados mais completos e profissionais
Está no nível esperado para avaliação acadêmica
*/