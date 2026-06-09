// importa o model (onde ficam os dados e regras)
const Product = require('../models/productModel');

/**
 * @controller ProductController
 * @description Intercepta as requisições HTTP da rota de produtos e
 * orquestra as respostas, conectando as rotas ao Model e às Views.
 */

/**
 * Lista todos os produtos e renderiza a view de produtos.
 * @async
 * @param {import('express').Request} req - Objeto de requisição do Express. Não utiliza parâmetros adicionais.
 * @param {import('express').Response} res - Objeto de resposta do Express.
 * @returns {void} Renderiza a view `produtos.ejs` com o array `produtos`.
 */
exports.listar = (req, res) => {
  // busca todos os produtos no model
  const produtos = Product.getAll();

  // renderiza a view "produtos.ejs" e envia os dados
  res.render('produtos', { produtos });
};

/**
 * Recebe os dados do formulário e cria um novo produto.
 * @param {import('express').Request} req - Objeto de requisição. Espera `nome` e `preco` em `req.body`.
 * @param {import('express').Response} res - Objeto de resposta do Express.
 * @returns {void} Redireciona para `/produtos` após salvar.
 */
exports.criar = (req, res) => {
  // pega os dados do formulário (vem do body)
  const { nome, preco } = req.body;

  // envia os dados para o model salvar
  Product.add({ nome, preco });

  // redireciona para a lista de produtos
  res.redirect('/produtos');
};

/**
 * Remove um produto existente pelo índice recebido via URL.
 * @param {import('express').Request} req - Objeto de requisição. Espera `id` em `req.params`.
 * @param {import('express').Response} res - Objeto de resposta do Express.
 * @returns {void} Redireciona para `/produtos` após a remoção.
 */
exports.deletar = (req, res) => {
  // pega o id pela URL (params)
  const id = req.params.id;

  // remove o produto no model
  Product.delete(id);

  // volta para a lista
  res.redirect('/produtos');
};

/**
 * Busca um produto pelo índice e renderiza o formulário de edição preenchido.
 * @param {import('express').Request} req - Objeto de requisição. Espera `id` em `req.params`.
 * @param {import('express').Response} res - Objeto de resposta do Express.
 * @returns {void} Renderiza a view `editar.ejs` com as variáveis `produto` e `id`.
 */
exports.editarForm = (req, res) => {
  // pega o id da URL
  const id = req.params.id;

  // busca o produto específico
  const produto = Product.getById(id);

  // renderiza a tela de edição com os dados preenchidos
  res.render('editar', { produto, id });
};

/**
 * Recebe os dados atualizados do formulário e salva as alterações.
 * @param {import('express').Request} req - Objeto de requisição. Espera `id` em `req.params` e `nome`, `preco` em `req.body`.
 * @param {import('express').Response} res - Objeto de resposta do Express.
 * @returns {void} Redireciona para `/produtos` após atualizar.
 */
exports.atualizar = (req, res) => {
  const id = req.params.id;

  // pega os novos dados do formulário
  const { nome, preco } = req.body;

  // atualiza o produto no model
  Product.update(id, { nome, preco });

  // redireciona para a lista atualizada
  res.redirect('/produtos');
};
