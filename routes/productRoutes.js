/**
 * @fileoverview Definição das rotas HTTP da entidade Produto.
 * Mapeia cada endpoint para o handler correspondente no Controller,
 * seguindo o padrão MVC onde as rotas atuam como ponto de entrada das requisições.
 * @module productRoutes
 */

const express = require('express');

/**
 * Instância do Router do Express para modularizar as rotas de produto.
 * Será registrada no `app.js` sob o prefixo `/produtos`.
 * @type {import('express').Router}
 */
const router = express.Router();

/**
 * Importa os handlers da camada Controller para associar às rotas.
 * @const {object} productController
 */
const productController = require('../controllers/productController');

// ─────────────────────────────────────────────
// Rotas de Listagem e Criação
// ─────────────────────────────────────────────

/**
 * @route GET /produtos
 * @description Exibe a listagem de todos os produtos cadastrados.
 * @access Público
 */
router.get('/', productController.listar);

/**
 * @route POST /produtos
 * @description Recebe os dados do formulário e cria um novo produto.
 * Espera `nome` e `preco` no corpo da requisição (req.body).
 * @access Público
 */
router.post('/', productController.criar);

// ─────────────────────────────────────────────
// Rotas de Remoção
// ─────────────────────────────────────────────

/**
 * @route POST /produtos/deletar/:id
 * @description Remove o produto correspondente ao índice informado na URL.
 * Utiliza POST por limitação dos formulários HTML (que não suportam DELETE nativamente).
 * @param {string} id - Índice do produto no array (vindo como parâmetro de rota).
 * @access Público
 * // TODO: Migrar para DELETE /produtos/:id quando o front-end suportar fetch/axios.
 */
router.post('/deletar/:id', productController.deletar);

// ─────────────────────────────────────────────
// Rotas de Edição
// ─────────────────────────────────────────────

/**
 * @route GET /produtos/editar/:id
 * @description Exibe o formulário de edição pré-preenchido com os dados do produto selecionado.
 * @param {string} id - Índice do produto no array (vindo como parâmetro de rota).
 * @access Público
 */
router.get('/editar/:id', productController.editarForm);

/**
 * @route POST /produtos/editar/:id
 * @description Salva as alterações do produto editado.
 * Espera `nome` e `preco` atualizados no corpo da requisição (req.body).
 * @param {string} id - Índice do produto no array (vindo como parâmetro de rota).
 * @access Público
 */
router.post('/editar/:id', productController.atualizar);

/**
 * Exporta o router para ser registrado no app.js como middleware de rota.
 */
module.exports = router;
