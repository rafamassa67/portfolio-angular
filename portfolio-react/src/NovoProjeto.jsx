import { useEffect, useState } from 'react';
import API from './api.js';

// NovoProjeto: formulario que cadastra (POST) ou edita (PUT) um projeto na API.
function NovoProjeto({ token, projetoEditando, aoSalvar, aoCancelarEdicao, aoExpirar }) {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tecnologias, setTecnologias] = useState('');
  const [ano, setAno] = useState(new Date().getFullYear());
  const [linkGithub, setLinkGithub] = useState('');
  const [aviso, setAviso] = useState('');
  const [erro, setErro] = useState('');

  // Preenche ou limpa o formulario quando o usuario clica em "Editar" na lista
  useEffect(() => {
    if (projetoEditando) {
      setNome(projetoEditando.nome || '');
      setDescricao(projetoEditando.descricao || '');
      setTecnologias(projetoEditando.tecnologias || '');
      setAno(projetoEditando.ano || new Date().getFullYear());
      setLinkGithub(projetoEditando.link_github || '');
      setAviso('');
      setErro('');
    } else {
      limparCampos();
    }
  }, [projetoEditando]);

  function limparCampos() {
    setNome('');
    setDescricao('');
    setTecnologias('');
    setAno(new Date().getFullYear());
    setLinkGithub('');
  }

  // salvar: manda o projeto para a API (POST se for novo, PUT se estiver editando).
  async function salvar(e) {
    e.preventDefault();
    setAviso('');
    setErro('');

    const editando = Boolean(projetoEditando);
    const url = editando ? `${API}/api/projetos/${projetoEditando.id}` : `${API}/api/projetos`;
    const metodo = editando ? 'PUT' : 'POST';

    try {
      const resposta = await fetch(url, {
        method: metodo,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          nome: nome,
          descricao: descricao,
          tecnologias: tecnologias,
          ano: Number(ano),
          link_github: linkGithub.trim() || null,
        }),
      });

      if (resposta.status === 401) {
        aoExpirar();
        return;
      }

      const dados = await resposta.json();
      if (!resposta.ok) {
        throw new Error(dados.erro || 'Erro ao salvar projeto');
      }

      if (editando) {
        setAviso(`Projeto ${projetoEditando.id} atualizado.`);
        aoCancelarEdicao();
      } else {
        setAviso(`Projeto ${dados.id} cadastrado.`);
        limparCampos();
      }

      aoSalvar();
    } catch (falha) {
      setErro('Não deu para salvar: ' + falha.message);
    }
  }

  return (
    <form onSubmit={salvar}>
      <h3>{projetoEditando ? `Editando projeto #${projetoEditando.id}` : 'Novo projeto'}</h3>
      <label>
        Nome
        <input name="nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
      </label>
      <label>
        Descrição
        <textarea name="descricao" value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
      </label>
      <label>
        Tecnologias
        <input name="tecnologias" value={tecnologias} onChange={(e) => setTecnologias(e.target.value)} required />
      </label>
      <label>
        Ano
        <input name="ano" type="number" value={ano} onChange={(e) => setAno(e.target.value)} required />
      </label>
      <label>
        Link do GitHub
        <input name="link_github" type="url" value={linkGithub} onChange={(e) => setLinkGithub(e.target.value)} placeholder="https://github.com..." />
      </label>
      <button type="submit">{projetoEditando ? 'Salvar alterações' : 'Salvar'}</button>
      {projetoEditando && (
        <button type="button" onClick={aoCancelarEdicao}>
          Cancelar edição
        </button>
      )}
      {aviso && <p className="aviso">{aviso}</p>}
      {erro && <p className="erro">{erro}</p>}
    </form>
  );
}

export default NovoProjeto;
