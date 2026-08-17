import {randomUUID} from "crypto";

export const pets = [
    {
        id: randomUUID(), // para gerar um ID único para cada pet, é usado o método randomUUID() do módulo 'crypto' do Node.js.
        nome: "Princesa",
        raça: "Gato",
        idade: 5,
        tutor: "Sandra Lourenço",
    },
    {
        id: randomUUID(),
        nome: "Petros",
        raça: "Shih Tzu",
        idade: 8,
        tutor: "Caciele Saner",
    },
    {
        id: randomUUID(),
        nome: "Spaike",
        raça: "Shih Tzu",
        idade: 6,
        tutor: "Rozeli Wollmann",
    },
    {
        id: randomUUID(),
        nome: "Tom",
        raça: "Vira-lata",
        idade: 10,
        tutor: "Mario Lourenço",
    },
];