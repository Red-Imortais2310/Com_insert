# Apresentação — Site “INSERT no SQL”

## 1) Objetivo do projeto
Este projeto transforma a pesquisa sobre o comando **`INSERT`** em SQL em um **site interativo**, feito apenas com:

- **HTML** (estrutura)
- **CSS** (design responsivo)
- **JavaScript** (interatividade)
- **SQL** (exemplos em arquivos separados)

A proposta é explicar de forma clara as **5 formas mais comuns de usar `INSERT`**, seguindo o modelo do PDF do exercício.

## 2) O que é o comando INSERT?
O comando **`INSERT`** é usado para **adicionar novos registros (linhas)** em uma tabela de um banco de dados.
Ele permite inserir valores em colunas específicas ou em todas as colunas, mantendo a integridade dos dados.

## 3) As 5 formas abordadas no site
O site apresenta as 5 formas abaixo (com sintaxe + exemplo):

1. **Inserir valores especificando colunas**
   - Ex.: `INSERT INTO Produtos (ID, Nome, Preco, Estoque) VALUES (...);`
2. **Inserir valores em todas as colunas (ordem dependente)**
   - Ex.: `INSERT INTO Produtos VALUES (...);`
3. **Inserir dados a partir de um `SELECT`**
   - Ex.: `INSERT INTO Produtos (...) SELECT ... FROM ProdutosAntigos ...;`
4. **Inserir múltiplas linhas em uma única declaração**
   - Ex.: `INSERT INTO Produtos (...) VALUES (...), (...), (...);`
5. **Inserir usando a cláusula `SET` (comum em MySQL)**
   - Ex.: `INSERT INTO Produtos SET ID=..., Nome=...;`

## 4) Diferencial do site (interatividade)
Além do texto explicativo, o site tem um **Laboratório**:

- Você clica em um tipo de `INSERT`
- O site atualiza o exemplo daquele tipo
- E gera um **vídeo (WebM)** simulando a **digitação do código SQL**

Isso torna a apresentação mais visual e diferente de um trabalho “só em texto”.

## 5) Estrutura de pastas (arquivos separados)
Dentro da pasta `insert-site/`:

- `index.html` — Página principal (conteúdo e seções)
- `styles.css` — Estilo (layout + efeitos visuais + responsividade)
- `app.js` — Lógica do “copiar” e geração do vídeo
- `sql/` — Pasta com os scripts SQL:
  - `01-criar-tabelas.sql` (cria `Produtos` e `ProdutosAntigos`)
  - `02-insert-com-colunas.sql`
  - `03-insert-sem-colunas.sql`
  - `04-insert-multiplas-linhas.sql`
  - `05-insert-select.sql`
  - `06-insert-default-values.sql` *(contém o exemplo `INSERT ... SET`)*

## 6) Como executar (passo a passo)
### Para ver o site
1. Abra a pasta `insert-site/`
2. Dê duplo clique em **`index.html`** (abre no navegador)
3. Vá no “Laboratório” e clique nas opções para ver o vídeo e copiar os SQL

### Para testar os SQL no banco
1. Rode `sql/01-criar-tabelas.sql`
2. Rode `sql/02` a `sql/06` para testar cada forma

## 7) Conclusão
O comando `INSERT` é essencial para inserir informações em bancos de dados.
Entender suas diferentes formas de uso ajuda a escolher a abordagem mais **segura**, **eficiente** e **adequada** para cada situação.

