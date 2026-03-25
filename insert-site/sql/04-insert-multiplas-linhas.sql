-- 04) Forma 4: Inserir Múltiplas Linhas em uma Única Declaração
-- Vantagem: pode ser mais eficiente do que executar vários INSERT individuais.

INSERT INTO Produtos (ID, Nome, Preco, Estoque)
VALUES
(3, 'Teclado', 150.00, 20),
(4, 'Monitor', 800.00, 5),
(5, 'Webcam', 120.00, 15);
