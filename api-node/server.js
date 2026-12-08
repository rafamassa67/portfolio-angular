const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('./db');

const app = express();
const PORTA = 3000;
const SEGREDO = 'eu-sou-os-guris7865-e-amo-a-thais';

app.use(cors());
app.use(express.json());

function autenticar(req, res, next) {
  const cabecalho = req.headers.authorization ?? '';
  const token = cabecalho.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ erro: 'Acesso negado: você precisa enviar um token de autenticação.' });
  }

  try {
    req.usuario = jwt.verify(token, SEGREDO);
    next();
  } catch (erro) {
    return res.status(401).json({ erro: 'Sua sessão expirou ou o token informado é inválido.' });
  }
}

app.get('/', (req, res) => {
  res.send('API do Portifolio em Node: no ar');
});

app.post('/api/login', async (req, res) => {
  try {
    const dados = req.body;

    if (!dados || !dados.email || !dados.senha) {
      return res.status(400).json({ erro: 'Informe email e senha' });
    }
    const [linhas] = await pool.execute('SELECT id, email, senha_hash FROM usuarios WHERE email = ?', [dados.email]);
    const usuario = linhas[0];

    if (!usuario) {
      return res.status(401).json({ erro: 'Credenciais inválidas: e-mail ou senha incorretos.' });
    }
    const confere = await bcrypt.compare(dados.senha, usuario.senha_hash);
    if (!confere) {
      return res.status(401).json({ erro: 'Credenciais inválidas: e-mail ou senha incorretos.' });
    }

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email },
      SEGREDO,
      { expiresIn: '24h' }
    );

    res.json({ token });
  } catch (erro) {
    res.status(500).json({ erro: 'Falha no servidor: ' + erro.message });
  }
});

app.get('/api/projetos', async (req, res) => {
  try {
    const sql = "SELECT id, nome, descricao, tecnologias, link_github, ano FROM projetos WHERE status = 'publicado' ORDER BY ano DESC, id";
    const [linhas] = await pool.execute(sql);

    res.json(linhas);
  } catch (erro) {
    res.status(500).json({ erro: 'Falha ao buscar projetos: ' + erro.message });
  }
});

app.get('/api/projetos/todos', autenticar, async (req, res) => {
  try {
    const sql = 'SELECT id, nome, descricao, tecnologias, link_github, status, ano FROM projetos ORDER BY ano DESC, id';
    const [linhas] = await pool.execute(sql);

    res.json(linhas);
  } catch (erro) {
    res.status(500).json({ erro: 'Falha ao buscar todos os projetos: ' + erro.message });
  }
});

app.get('/api/projetos/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ erro: 'ID de projeto invalido' });
    }

    const sql = "SELECT id, nome, descricao, tecnologias, link_github, ano FROM projetos WHERE id = ? AND status = 'publicado'";
    const [linhas] = await pool.execute(sql, [id]);
    if (linhas.length === 0) {
      return res.status(404).json({ erro: 'Projeto nao encontrado' });
    }
    res.json(linhas[0]);
  } catch (erro) {
    res.status(500).json({ erro: 'Falha ao buscar projeto: ' + erro.message });
  }
});

app.post('/api/projetos', autenticar, async (req, res) => {
  try {
    const dados = req.body;

    if (!dados || !dados.nome) {
      return res.status(400).json({ erro: 'Informe pelo menos o nome do projeto' });
    }

    const sql = 'INSERT INTO projetos (nome, descricao, tecnologias, link_github, ano, status) VALUES (?, ?, ?, ?, ?, ?)';

    const [resultado] = await pool.execute(sql, [
      dados.nome,
      dados.descricao ?? '',
      dados.tecnologias ?? '',
      dados.link_github ?? '',
      dados.ano ?? new Date().getFullYear(),
      'publicado'
    ]);

    res.status(201).json({ id: resultado.insertId });
  } catch (erro) {
    res.status(500).json({ erro: 'Falha no servidor: ' + erro.message });
  }
});

app.put('/api/projetos/:id', autenticar, async (req, res) => {
  try {
    const dados = req.body;

    if (!dados || !dados.nome) {
      return res.status(400).json({ erro: 'Informe pelo menos o nome do projeto' });
    }

    const sql = 'UPDATE projetos SET nome = ?, descricao = ?, tecnologias = ?, link_github = ?, ano = ? WHERE id = ?';

    const [resultado] = await pool.execute(sql, [
      dados.nome,
      dados.descricao ?? '',
      dados.tecnologias ?? '',
      dados.link_github ?? '',
      dados.ano ?? new Date().getFullYear(),
      req.params.id
    ]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Projeto nao encontrado' });
    }

    res.json({ mensagem: 'Projeto atualizado' });
  } catch (erro) {
    res.status(500).json({ erro: 'Falha no servidor: ' + erro.message });
  }
});

app.delete('/api/projetos/:id', autenticar, async (req, res) => {
  try {
    const [resultado] = await pool.execute('DELETE FROM projetos WHERE id = ?', [req.params.id]);
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Projeto não encontrado' });
    }

    res.status(204).end();
  } catch (erro) {
    res.status(500).json({ erro: 'Falha no servidor: ' + erro.message });
  }
});

// --- ROTAS DE TECNOLOGIAS ---

app.get('/api/tecnologias', async (req, res) => {
  try {
    const sql = "SELECT id, nome, descricao, categoria, ano_criacao FROM tecnologias WHERE status = 'ativo' ORDER BY categoria, nome";
    const [linhas] = await pool.execute(sql);

    res.json(linhas);
  } catch (erro) {
    res.status(500).json({ erro: 'Falha ao buscar tecnologias: ' + erro.message });
  }
});

app.post('/api/tecnologias', autenticar, async (req, res) => {
  try {
    const dados = req.body;

    if (!dados || !dados.nome) {
      return res.status(400).json({ erro: 'Informe pelo menos o nome da tecnologia' });
    }

    const sql = 'INSERT INTO tecnologias (nome, descricao, categoria, ano_criacao, status) VALUES (?, ?, ?, ?, ?)';

    const [resultado] = await pool.execute(sql, [
      dados.nome,
      dados.descricao ?? '',
      dados.categoria ?? 'Geral',
      dados.ano_criacao ?? new Date().getFullYear(),
      'ativo'
    ]);

    res.status(201).json({ id: resultado.insertId });
  } catch (erro) {
    res.status(500).json({ erro: 'Falha no servidor: ' + erro.message });
  }
});

app.put('/api/tecnologias/:id', autenticar, async (req, res) => {
  try {
    const dados = req.body;

    if (!dados || !dados.nome) {
      return res.status(400).json({ erro: 'Informe pelo menos o nome da tecnologia' });
    }

    const sql = 'UPDATE tecnologias SET nome = ?, descricao = ?, categoria = ?, ano_criacao = ? WHERE id = ?';

    const [resultado] = await pool.execute(sql, [
      dados.nome,
      dados.descricao ?? '',
      dados.categoria ?? 'Geral',
      dados.ano_criacao ?? new Date().getFullYear(),
      req.params.id
    ]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Tecnologia nao encontrada' });
    }

    res.json({ mensagem: 'Tecnologia atualizada' });
  } catch (erro) {
    res.status(500).json({ erro: 'Falha no servidor: ' + erro.message });
  }
});

app.delete('/api/tecnologias/:id', autenticar, async (req, res) => {
  try {
    const [resultado] = await pool.execute('DELETE FROM tecnologias WHERE id = ?', [req.params.id]);
    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: 'Tecnologia não encontrada' });
    }

    res.status(204).end();
  } catch (erro) {
    res.status(500).json({ erro: 'Falha no servidor: ' + erro.message });
  }
});

app.listen(PORTA, () => {
  console.log('API no ar em http://localhost:' + PORTA);
});
