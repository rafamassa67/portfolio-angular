import { useState, useEffect } from 'react';
import API from './api.js';

function Catalogo() {
  const [tecnologias, setTecnologias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [usandoReserva, setUsandoReserva] = useState(false);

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
      // Cópia de reserva: arquivo fixo publicado junto com o site.
      try {
        const respostaReserva = await fetch(import.meta.env.BASE_URL + 'tecnologias-reserva.json');
        if (!respostaReserva.ok) {
          throw new Error('reserva indisponível: ' + respostaReserva.status);
        }
        setTecnologias(await respostaReserva.json());
        setUsandoReserva(true);
      } catch {
        // Sem API e sem reserva: fica só a mensagem de erro acima.
      }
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
      {usandoReserva && (
        <p className="aviso">
          Cópia de reserva: estas tecnologias vêm de um arquivo fixo do site, não do banco.
        </p>
      )}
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
