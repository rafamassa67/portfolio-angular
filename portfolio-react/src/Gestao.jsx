import { useEffect, useState } from 'react';
import API from './api.js';
import NovoProjeto from './NovoProjeto.jsx';

// Gestao: a area de quem cuida do Portfolio. Mora no endereco "/gestao".
function Gestao() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') ?? '');
  const [erro, setErro] = useState('');

  const [projetos, setProjetos] = useState([]);
  const [carregandoLista, setCarregandoLista] = useState(false);
  const [erroLista, setErroLista] = useState('');
  const [projetoEditando, setProjetoEditando] = useState(null);

  // Busca todos os projetos (publicados e rascunhos) para exibir na area de gestao
  async function carregarProjetos() {
    setCarregandoLista(true);
    setErroLista('');
    try {
      const resposta = await fetch(API + '/api/projetos/todos', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (resposta.status === 401) {
        tratarTokenVencido();
        return;
      }
      if (!resposta.ok) {
        throw new Error('a API respondeu: ' + resposta.status);
      }
      const dados = await resposta.json();
      setProjetos(dados);
    } catch (falha) {
      if (falha.message === 'Failed to fetch') {
        setErroLista('A API está desligada ou inacessível no momento. Verifique se o servidor está rodando.');
      } else {
        setErroLista('Não deu para carregar a lista: ' + falha.message);
      }
    } finally {
      setCarregandoLista(false);
    }
  }

  useEffect(() => {
    if (token) {
      carregarProjetos();
    }
  }, [token]);

  // entrar: manda email e senha para a API. Se conferem, ela devolve o token.
  async function entrar(e) {
    e.preventDefault();
    setErro('');
    try {
      const resposta = await fetch(API + '/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, senha: senha }),
      });
      const dados = await resposta.json();
      if (!resposta.ok) {
        throw new Error(dados.erro);
      }
      localStorage.setItem('token', dados.token);
      setToken(dados.token);
    } catch (falha) {
      if (falha.message === 'Failed to fetch') {
        setErro('Não foi possível conectar ao servidor. A API parece estar desligada.');
      } else {
        setErro('Não deu para entrar: ' + falha.message);
      }
    }
  }

  function sair() {
    localStorage.removeItem('token');
    setToken('');
    setProjetoEditando(null);
  }

  // Chamado quando qualquer pedido recebe status 401
  function tratarTokenVencido() {
    localStorage.removeItem('token');
    setToken('');
    setProjetoEditando(null);
    setErro('Sua sessão expirou ou o token é inválido. Faça login novamente.');
  }

  // Excluir projeto (DELETE com token)
  async function excluirProjeto(id) {
    setErroLista('');
    try {
      const resposta = await fetch(`${API}/api/projetos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (resposta.status === 401) {
        tratarTokenVencido();
        return;
      }

      if (!resposta.ok) {
        const dados = await resposta.json();
        throw new Error(dados.erro || 'Erro ao excluir');
      }

      // Remove o projeto da lista na tela sem precisar de F5
      setProjetos(projetos.filter((p) => p.id !== id));
      if (projetoEditando && projetoEditando.id === id) {
        setProjetoEditando(null);
      }
    } catch (falha) {
      if (falha.message === 'Failed to fetch') {
        setErroLista('Não foi possível excluir: a API está desligada ou fora do ar.');
      } else {
        setErroLista('Não deu para excluir: ' + falha.message);
      }
    }
  }

  // Sem token, a tela e o formulario de login.
  if (!token) {
    return (
      <section className="gestao">
        <h2>Gestão</h2>
        <form onSubmit={entrar}>
          <label>
            E-mail
            <input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            Senha
            <input name="senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
          </label>
          <button type="submit">Entrar</button>
        </form>
        {erro && <p className="erro">{erro}</p>}
      </section>
    );
  }

  // Com token, a tela e a area de gestao.
  return (
    <section className="gestao">
      <h2>Gestão</h2>
      <p>Você entrou. O token está guardado.</p>
      <button onClick={sair}>Sair</button>

      <NovoProjeto
        token={token}
        projetoEditando={projetoEditando}
        aoSalvar={carregarProjetos}
        aoCancelarEdicao={() => setProjetoEditando(null)}
        aoExpirar={tratarTokenVencido}
      />

      <h3>Projetos cadastrados</h3>
      {carregandoLista && <p>Carregando projetos...</p>}
      {erroLista && <p className="erro">{erroLista}</p>}
      {!carregandoLista && projetos.length === 0 && <p>Nenhum projeto cadastrado.</p>}

      <ul>
        {projetos.map((p) => (
          <li key={p.id}>
            <strong>{p.nome}</strong> ({p.ano}) — {p.tecnologias}{' '}
            <button type="button" onClick={() => setProjetoEditando(p)}>
              Editar
            </button>{' '}
            <button type="button" onClick={() => excluirProjeto(p.id)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Gestao;
