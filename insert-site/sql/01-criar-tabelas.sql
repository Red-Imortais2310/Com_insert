-- 01) Script base: cria as tabelas usadas nos exemplos (modelo do PDF)
-- Tabelas: Produtos e ProdutosAntigos

CREATE TABLE Produtos (
  ID INT PRIMARY KEY,
  Nome VARCHAR(120) NOT NULL,
  Preco DECIMAL(10, 2) NOT NULL,
  Estoque INT NOT NULL
);

-- Tabela de origem para o exemplo INSERT ... SELECT
CREATE TABLE ProdutosAntigos (
  ID INT PRIMARY KEY,
  Nome VARCHAR(120) NOT NULL,
  Preco DECIMAL(10, 2) NOT NULL,
  Estoque INT NOT NULL
);
