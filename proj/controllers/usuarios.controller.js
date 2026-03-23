let usuarios = [
    {
        "id":1,
        "nome":"Edinho"
    },
    {
        "id":2,
        "nome":"Miguel"
    }
];

exports.listar = (req, res) => {
    res.json(usuarios);
};

exports.buscarPorId = (req, res) => {

};

exports.cadastrar = (req, res) => {

};

exports.remover = (req, res) => {

};
