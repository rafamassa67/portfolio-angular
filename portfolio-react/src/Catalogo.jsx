import { useState, useEffect } from 'react';
import API from './api.js';

function Catalogo() {
  const [tecnologias, setTecnologias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  async function buscarTecnologias() {
    try {
      const resposta = await fetch(API + '/api/tecnologias');
      if (!resposta.ok) {
        throw new Error('a API respondeu: ' + resposta.status);
      }
      const dados = await resposta.json();
      setTecnologias(dados);
    } catch (falha) {
      setErro('Não deu para carregar o catálogo: ' + falha.message);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    buscarTecnologias();
  }, []);

  return (
    <section className="catalogo">
      <h2>Catálogo de tecnologias</h2>
      {carregando && <p>Carregando catálogo...</p>}
      {erro && <p className="erro">{erro}</p>}
      <ul>
        {tecnologias.map((tec) => (
          <li key={tec.id}>
            {tec.nome} · {tec.categoria}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Catalogo;
