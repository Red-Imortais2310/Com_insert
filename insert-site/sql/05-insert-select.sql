-- 05) Forma 4: INSERT ... SELECT
-- Insere linhas usando o resultado de um SELECT (copiando/filtrando dados).
-- Exemplo do PDF: move produtos com estoque baixo de ProdutosAntigos para Produtos.
-- Dica: antes, insira algo em ProdutosAntigos para testar:
-- INSERT INTO ProdutosAntigos (ID, Nome, Preco, Estoque) VALUES (10, 'Produto X', 99.90, 3);

INSERT INTO Produtos (ID, Nome, Preco, Estoque)
SELECT ID, Nome, Preco, Estoque
FROM ProdutosAntigos
WHERE Estoque < 5;
