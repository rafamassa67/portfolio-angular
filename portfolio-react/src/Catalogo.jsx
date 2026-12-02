import { useState, useEffect } from 'react';
import API from './api.js';

function Catalogo() {
  const [tecnologias, setTecnologias] = useState([]);

  async function buscarTecnologias() {
    try {
      const resposta = await fetch(API + '/api/tecnologias');
      if (!resposta.ok) {
        throw new Error('a API respondeu: ' + resposta.status);
      }
      const dados = await resposta.json();
      setTecnologias(dados);
    } catch (falha) {
      console.error('Não deu para carregar as tecnologias: ' + falha.message);
    }
  }

  useEffect(() => {
    buscarTecnologias();
  }, []);

  return (
    <section className="catalogo">
      <h2>Catálogo de tecnologias</h2>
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