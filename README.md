##Sistema de Produtos Documentado

Projeto desenvolvido em Node.js utilizando o padrão arquitetural MVC (Model-View-Controller), com foco na aplicação de boas práticas de organização de código e documentação interna utilizando JSDoc.

Objetivo

O objetivo deste projeto é demonstrar a estruturação de uma aplicação web em camadas, facilitando a manutenção, a reutilização de código e a compreensão do sistema por outros desenvolvedores.

Além disso, o projeto apresenta a utilização da ferramenta JSDoc para documentar classes, métodos, parâmetros e retornos, tornando o código mais legível e profissional.

Tecnologias Utilizadas
Node.js
Express.js
EJS
CSS
JSDoc
Estrutura do Projeto
projeto-mvc/
│
├── app.js
├── package.json
│
├── controllers/
│   └── ProductController.js
│
├── models/
│   └── ProductModel.js
│
├── routes/
│   └── productRoutes.js
│
├── views/
│   └── products.ejs
│
├── public/
│   └── css/
│
└── docs/
Arquitetura MVC
Model

Responsável pelo gerenciamento dos dados e regras de negócio da aplicação.

Controller

Responsável por receber as requisições HTTP, processar as informações e retornar as respostas adequadas.

View

Responsável pela apresentação das informações ao usuário através das páginas renderizadas.

Middleware

Responsável por interceptar e processar requisições antes que elas cheguem às rotas da aplicação.

Instalação
1. Clonar o repositório
git clone https://github.com/SEU-USUARIO/sistema-produtos-documentado.git
2. Acessar a pasta do projeto
cd sistema-produtos-documentado/projeto-mvc
3. Instalar as dependências
npm install
Executando o Projeto

Inicie o servidor com:

node app.js

ou

npm start

A aplicação estará disponível em:

http://localhost:3000
Documentação com JSDoc

Este projeto utiliza JSDoc para documentação interna do código.

Instalar o JSDoc
npm install -g jsdoc
Gerar a documentação
jsdoc app.js controllers/*.js models/*.js -d docs
Visualizar a documentação

Abra o arquivo:

docs/index.html
Componentes Documentados

O projeto possui documentação JSDoc nos seguintes componentes:

Classe Model
Métodos do Controller
Configuração inicial dos Middlewares
Parâmetros dos métodos (@param)
Retornos dos métodos (@returns)
Descrições de classes (@class e @classdesc)
Boas Práticas Aplicadas
Separação de responsabilidades utilizando MVC
Organização modular do código
Comentários padronizados com JSDoc
Estrutura de projeto escalável
Código de fácil manutenção
Autor

Raissa de Oliveira Lahm

Projeto acadêmico desenvolvido para a disciplina de Desenvolvimento Web com Node.js, utilizando o padrão MVC e documentação de código com JSDoc.
