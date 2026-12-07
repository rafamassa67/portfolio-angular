app.get('/api/tecnologias', async (req, res) => {
  try {
    const [tecnologias] = await conexao.query(
      "SELECT id, nome, descricao, categoria, ano_criacao FROM tecnologias WHERE status = 'ativo' ORDER BY categoria, nome"
    );
    res.json(tecnologias);
  } catch (erro) {
    console.error(erro);
    res.status(500).json({ erro: 'Erro ao buscar tecnologias' });
  }
});