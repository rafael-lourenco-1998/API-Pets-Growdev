import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";

import { randomUUID } from "crypto";
import { pets } from "./pets.js";
import { middlewereValidation } from "./middleweres.js";


const app = express();

app.use(express.json());
app.use(cors());


//Métoda GET - http://localhost:3333/pets com Query Params
app.get("/pets", (req, res) => {
    try {
        const { nome, raça, idade, tutor } = req.query; // cria uma const que recebe dados do 'Query Params' (nome, raça, idade, tutor) passados pelo cliente.
        let dados = pets; // adicionando a lista de pets a variável 'dados'.

        if (nome) {
            dados = dados.filter((item) => item.nome.includes(nome));
            // filtra os pets que contenham o query params informado pelo cliente.
        };

        if (raça) {
            dados = dados.filter((item) => item.raça.includes(raça));
            // filtra os pets que contenham o query params informado pelo cliente.
        };

        if (idade) {
            dados = dados.filter((item) => item.idade >= Number(idade));
            // filtra os pets pela idade maior ou igual ao informada na query.
        };

        if (tutor) {
            dados = dados.filter((item) => item.tutor.includes(tutor));
            // filtra os pets que contenham o query params informado pelo cliente.
        };


        res.status(200).send({
            ok: true,
            mensagem: "Pets listados com sucesso!",
            dados: dados
        });

    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }; // try/catch é usado para tratar erros, caso aconteçam.
});


//Métoda GET/:ID - http://localhost:3333/pets/:id
app.get("/pets/:id", (req, res) => {
    try {
        const { id } = req.params; // cria uma const 'ID' que recebe dados do parâmetro ID passado pelo cliente.

        const pet = pets.find((item) => item.id === id); // busca na lista 'pets' um 'item' com o id igual(===) ao ID passado pelo cliente, e armazena na variável 'pet'.

        if (!pet) {
            return res.status(404).send({
                ok: false,
                mensagem: "Pet com ID não encontrado!"
            }); //'return' para retornar imediatamente o erro, caso não encontre o ID fornecido, com a mensagem no erro 404.
        };

        res.status(200).send({
            ok: true,
            mensagem: "Pet listado com sucesso!",
            dados: pet
        });

    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }; // try/catch é usado para tratar erros, caso aconteçam.
});


//Método POST - http://localhost:3333/pets
app.post("/pets", [middlewereValidation], (req, res) => {
    try {
        const body = req.body; // cria uma const "body" que recebe os dados passados pelo cliente no 'body' da requisição."

        const novoPet = { // armazena os dados enviado na requisição em uma variável do tipo objeto.
            id: randomUUID(),
            nome: body.nome,
            raça: body.raça,
            idade: body.idade,
            tutor: body.tutor
        };

        pets.push(novoPet); // adiciona o novo pet na lista de pets.

        res.status(201).send({
            ok: true,
            mensagem: "Pet criado com sucesso!",
            dados: novoPet
        });

    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }; // try/catch é usado para tratar erros, caso aconteçam.
});


//Método PUT - http://localhost:3333/pets/:id
app.put("/pets/:id", [middlewereValidation], (req, res) => {
    try {
        const { id } = req.params; // cria uma const 'ID' que recebe dados do parâmetro ID passado pelo cliente.
        const { nome, raça, idade, tutor } = req.body; // cria uma const (nome, raça, idade, tutor) que recebe os dados passados pelo cliente no 'body' da requisição.

        const pet = pets.find((item) => item.id == id); // busca na lista 'pets' com id igual(===) ao id passado pelo cliente.

        if (!pet) { // se não econtrar o ID fornecido, retorna o erro.
            return res.status(404).send({
                ok: false,
                mensagem: "Pet com ID não encontrado!"
            });
        };

        pet.nome = nome;
        pet.raça = raça;
        pet.idade = idade;
        pet.tutor = tutor;
        // adiciona os dados passados pelo cliente, dentro de cada propriedade do objeto 'pet' para atualizar os dados armazenados.

        res.status(200).send({
            ok: true,
            mensagem: "Pet atualizado com sucesso!",
            dados: pet
        });

    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    }; //try/catch para tratar erros, caso aconteçam.
});


//Método DELETE - http://localhost:3333/pets/:id
app.delete("/pets/:id", (req, res) => {
    try {
        const { id } = req.params; // cria uma const 'ID' que recebe dados do parâmetro ID passado pelo cliente.

        const petIndex = pets.findIndex((item) => item.id === id); // busca na lista 'pets' o índice do pet com ID igual(===) ao ID passado pelo cliente.

        if (petIndex < 0) { // ídice menor que ZERO(inexistente) retorna o erro.
            return res.status(404).send({
                ok: false,
                mensagem: "Pet com o ID não encontrado!"
            });
        };

        pets.splice(petIndex, 1); // excluí da lista de 'pets' o item encontrado e armazenado na variável "petIndex".

        res.status(200).send({
            ok: true,
            mensagem: "Pet deletado com sucesso!",
            dados: pets
        });

    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    };
});


const porta = process.env.PORT;
// para acessar os valores usando na variável declarada no '.env'.

app.listen(porta, () => {
    console.log(`Servidor usando a porta ${porta}!`)
});
// para determinar a porta que deve ser usada pela API, e um console.log dizendo qual porta está sendo usada.