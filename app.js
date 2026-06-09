/**
 * @fileoverview Ponto de entrada principal da aplicação.
 * Configura o servidor Express, define middlewares globais, registra as rotas
 * e inicia a escuta na porta definida. Segue o padrão MVC com EJS como View Engine.
 * @module app
 */

const express = require('express');
const path = require('path');

/**
 * Instância principal do servidor Express.
 * @type {import('express').Application}
 */
const app = express();

// ─────────────────────────────────────────────
// Configuração da View Engine
// ─────────────────────────────────────────────

/**
 * Define o EJS como motor de renderização de views.
 * Os arquivos `.ejs` devem estar na pasta `/views`.
 */
app.set('view engine', 'ejs');

// ─────────────────────────────────────────────
// Middlewares Globais
// ─────────────────────────────────────────────

/**
 * Habilita o parsing de dados enviados por formulários HTML (application/x-www-form-urlencoded).
 * Necessário para acessar `req.body` nos Controllers.
 */
app.use(express.urlencoded({ extended: true }));

/**
 * Serve os arquivos estáticos (CSS, imagens, JS do front-end) da pasta `/public`.
 */
app.use(express.static(path.join(__dirname, 'public')));

// ─────────────────────────────────────────────
// Importação de Rotas
// ─────────────────────────────────────────────

/**
 * Módulo de rotas da entidade Produto.
 * @const {import('express').Router} productRoutes
 */
const productRoutes = require('./routes/productRoutes');

// ─────────────────────────────────────────────
// Rotas de Páginas Estáticas
// ─────────────────────────────────────────────

/**
 * @route GET /
 * @description Renderiza a página inicial da aplicação.
 */
app.get('/', (req, res) => res.render('home'));

/**
 * @route GET /sobre
 * @description Renderiza a página "Sobre" da aplicação.
 */
app.get('/sobre', (req, res) => res.render('sobre'));

/**
 * @route GET /contato
 * @description Renderiza o formulário de contato.
 */
app.get('/contato', (req, res) => res.render('contato'));

// ─────────────────────────────────────────────
// Rota de Recebimento de Contato
// ─────────────────────────────────────────────

/**
 * Processa o envio do formulário de contato.
 *
 * @route POST /contato
 * @description Recebe os dados do formulário de contato e exibe no terminal (simulação de envio).
 * Espera `nome`, `email` e `mensagem` em `req.body`.
 * @param {import('express').Request} req - Objeto de requisição. Campos esperados: nome, email, mensagem.
 * @param {import('express').Response} res - Objeto de resposta.
 * @returns {void} Envia a mensagem de confirmação em texto simples.
 * // TODO: Substituir o console.log por um serviço real de envio de e-mail (ex: Nodemailer).
 */
app.post('/contato', (req, res) => {
  const { nome, email, mensagem } = req.body;

  // Exibe os dados no terminal — simulação de envio enquanto o serviço real não é implementado
  console.log('--- NOVA MENSAGEM ---');
  console.log('Nome:', nome);
  console.log('Email:', email);
  console.log('Mensagem:', mensagem);

  res.send('Mensagem enviada com sucesso!');
});

// ─────────────────────────────────────────────
// Registro das Rotas de Produto
// ─────────────────────────────────────────────

/**
 * Registra as rotas de produto sob o prefixo `/produtos`.
 * Todas as rotas definidas em `productRoutes` ficarão acessíveis em `/produtos/*`.
 */
app.use('/produtos', productRoutes);

// ─────────────────────────────────────────────
// Inicialização do Servidor
// ─────────────────────────────────────────────

/**
 * Porta em que o servidor irá escutar as requisições.
 * @constant {number}
 */
const PORT = 3001;

/**
 * Inicia o servidor Express na porta definida.
 * Após iniciar, exibe no terminal a URL de acesso local.
 */
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
