const express = require('express');
const routes = express.Router();

const Comentario = require('./controllers/comentario');
const Equipamento = require('./controllers/equipamento');
const Perfil = require('./controllers/perfil');
const Usuario = require('./controllers/usuario');
// const Motorista = require('./controllers/motorista');
// const Viagem = require('./controllers/viagem');

routes.get('/', (req, res) => {
  return res.json({ titulo: 'tecmen' });
});

routes.post('/comentario', Comentario.create);
routes.get('/comentario', Comentario.read);
routes.get('/comentario/:id', Comentario.readOne);
routes.patch('/comentario/:id', Comentario.update);
routes.delete('/comentario/:id', Comentario.remove);

module.exports = routes;

routes.post('/equipamento', Equipamento.create);
routes.get('/equipamento', Equipamento.read);
routes.get('/equipamento/:id', Equipamento.readOne);
routes.patch('/equipamento/:id', Equipamento.update);
routes.delete('/equipamento/:id', Equipamento.remove);

module.exports = routes;

routes.post('/perfil', Perfil.create);
routes.get('/perfil', Passageiro.read);
routes.get('/perfil/:id', Passageiro.readOne);
routes.patch('/perfil/:id', Passageiro.update);
routes.delete('/perfil/:id', Passageiro.remove);

module.exports = routes;

routes.post('/usuario', Usuario.create);
routes.get('/usuario', Passageiro.read);
routes.get('/usuario/:id', Passageiro.readOne);
routes.patch('/usuario/:id', Passageiro.update);
routes.delete('/usuario/:id', Passageiro.remove);

module.exports = routes;