-- 02) Forma 1: INSERT com lista de colunas + VALUES
-- Vantagem: é mais claro e mais seguro contra mudanças na tabela.

INSERT INTO Produtos (ID, Nome, Preco, Estoque)
VALUES (1, 'Notebook', 2500.00, 10);
