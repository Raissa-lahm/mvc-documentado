// array que armazena os produtos (simulando um banco de dados)
let produtos = [];

/**
 * @class ProductModel
 * @classdesc Gerencia as operações de persistência da entidade Produto,
 * simulando um banco de dados por meio de um array em memória.
 */
module.exports = {

  /**
   * Retorna todos os produtos cadastrados.
   * @method getAll
   * @returns {Array<{nome: string, preco: string|number}>} Array com todos os produtos.
   */
  getAll: () => produtos,

  /**
   * Adiciona um novo produto ao array.
   * @method add
   * @param {{nome: string, preco: string|number}} produto - Objeto do produto a ser adicionado.
   * @returns {void}
   */
  add: (produto) => {
    produtos.push(produto);
  },

  /**
   * Remove um produto pelo seu índice.
   * @method delete
   * @param {number|string} id - Índice do produto no array.
   * @returns {void}
   */
  delete: (id) => {
    produtos.splice(id, 1);
  },

  /**
   * Busca um produto específico pelo seu índice.
   * @method getById
   * @param {number|string} id - Índice do produto no array.
   * @returns {{nome: string, preco: string|number}|undefined} O produto encontrado, ou `undefined` se não existir.
   */
  getById: (id) => {
    return produtos[id];
  },

  /**
   * Atualiza os dados de um produto existente.
   * @method update
   * @param {number|string} id - Índice do produto a ser atualizado.
   * @param {{nome: string, preco: string|number}} novoProduto - Objeto com os novos dados.
   * @returns {void}
   */
  update: (id, novoProduto) => {
    produtos[id] = novoProduto;
  }
};
