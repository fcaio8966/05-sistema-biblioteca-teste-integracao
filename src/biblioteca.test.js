const bibliotecaService = require("./biblioteca.service");
const bibliotecaModel = require("./biblioteca.model");

// Antes de cada teste, zera os livros do array do model
beforeEach(() => {
  bibliotecaModel.listarTodosLivros().length = 0;
});

describe("Testes do biblioteca.service.js", () => {
  test("Deve retornar erro se o nome não for informado", () => {
    const resultado = bibliotecaService.criarLivro("", "Caio", 2010, "Horror");
    expect(resultado).toBe("Erro: Nome é obrigatório!");
  });

  test("Deve retornar erro se o autor não for informado", () => {
    const resultado = bibliotecaService.criarLivro("Livro X", "", 2010, "Horror");
    expect(resultado).toBe("Erro: Autor é obrigatório!");
  });

  test("Deve retornar erro se o ano de publicação não for informado", () => {
    const resultado = bibliotecaService.criarLivro("Livro X", "Caio", null, "Horror");
    expect(resultado).toBe("Erro: Ano de publicação é obrigatório!");
  });

  test("Deve criar um livro corretamente quando todos os campos forem informados", () => {
    const livro = bibliotecaService.criarLivro("Dom Casmurro", "Machado de Assis", 1899, "Romance");

    expect(livro).toHaveProperty("id");
    expect(livro.nome).toBe("Dom Casmurro");
    expect(livro.autor).toBe("Machado de Assis");
    expect(livro.ano_publicacao).toBe(1899);
    expect(livro.categoria).toBe("Romance");
  });

  test("Deve listar todos os livros", () => {
    bibliotecaService.criarLivro("Livro A", "Autor A", 2001, "Terror");
    bibliotecaService.criarLivro("Livro B", "Autor B", 2002, "Aventura");

    const livros = bibliotecaService.listarLivros();
    expect(livros.length).toBe(2);
  });

  test("Deve buscar livro por nome", () => {
    bibliotecaService.criarLivro("Livro A", "Autor A", 2001, "Terror");
    bibliotecaService.criarLivro("Livro B", "Autor B", 2002, "Aventura");

    const resultado = bibliotecaService.buscarLivroPorNome("Livro B");
    expect(resultado[0].nome).toBe("Livro B");
  });

  test("Deve buscar livro por categoria", () => {
    bibliotecaService.criarLivro("Livro A", "Autor A", 2001, "Terror");
    bibliotecaService.criarLivro("Livro B", "Autor B", 2002, "Aventura");

    const resultado = bibliotecaService.buscarLivroPorCategoria("Terror");
    expect(resultado[0].categoria).toBe("Terror");
  });

  test("Deve retornar erro ao buscar por nome vazio", () => {
    const resultado = bibliotecaService.buscarLivroPorNome("");
    expect(resultado).toBe("Erro: Título é obrigatório para busca");
  });

  test("Deve retornar erro ao buscar por categoria vazia", () => {
    const resultado = bibliotecaService.buscarLivroPorCategoria("");
    expect(resultado).toBe("Erro: Categoria é obrigatória para busca");
  });
});
