

export const middlewereValidation = (req, res, next) => {
    try {
        const body = req.body;

        if (!body.nome) {
            return res.status(400).send({
                ok: false,
                mensagem: "O campo 'nome' não foi preenchido ou foi preenchido incorretamente!"
            });
        };

        if (!body.raça) {
            return res.status(400).send({
                ok: false,
                mensagem: "O campo 'raça' não foi preenchido ou foi preenchido incorretamente!"
            });
        };

        if (!body.idade) {
            return res.status(400).send({
                ok: false,
                mensagem: "O campo 'idade' não foi preenchido ou foi preenchido incorretamente!"
            });
        };

        if (!body.tutor) {
            return res.status(400).send({
                ok: false,
                mensagem: "O campo 'tutor' não foi preenchido ou foi preenchido incorretamente!"
            });
        };

        next();

    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        });
    };
//É um middlewere que recebe o 'body' da requisição enviado pelo cliente, e verifica se todos os campos estão preenchidos corretamente,
//caso esteja tudo certo, aciona o 'next()' e avança para a rota, se não, retorna o erro do preenchimento dos campos ou o erro com da requisiçao(try/catch).
};