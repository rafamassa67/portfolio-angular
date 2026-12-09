import { useEffect, useState } from 'react';
import API from './api.js';
import CardProjeto from './CardProjeto.jsx';
import Contato from './Contato.jsx';
import Catalogo from './Catalogo.jsx';

function Inicio() {
  const [projetos, setProjetos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [usandoReserva, setUsandoReserva] = useState(false);

  // buscarProjetos: pede a lista para a API e guarda a resposta no estado
  async function buscarProjetos() {
    try {
      const resposta = await fetch(API + '/api/projetos');
      if (!resposta.ok) {
        throw new Error('a API respondeu: ' + resposta.status);
      }
      const dados = await resposta.json();
      setProjetos(dados);
    } catch (falha) {
      setErro('Não deu para carregar os projetos: ' + falha.message);
      // Cópia de reserva: com a API fora do ar, mostra o arquivo estático publicado junto com o site.
      try {
        const respostaReserva = await fetch(import.meta.env.BASE_URL + 'projetos-reserva.json');
        if (!respostaReserva.ok) {
          throw new Error('reserva indisponível: ' + respostaReserva.status);
        }
        setProjetos(await respostaReserva.json());
        setUsandoReserva(true);
      } catch {
        // Sem API e sem reserva: fica só a mensagem de erro acima.
      }
    } finally {
      setCarregando(false);
    }
  }

  // O efeito roda depois que a tela foi desenhada. A lista vazia do final
  // garante que isso aconteca so uma vez.
  useEffect(() => {
    buscarProjetos();
  }, []);

  return (
    <>
      <h2>Projetos</h2>
      {carregando && <p>Carregando projetos...</p>}
      {erro && <p className="erro">{erro}</p>}
      {usandoReserva && (
        <p className="aviso">
          Cópia de reserva: estes projetos vêm de um arquivo fixo do site, não do banco. Podem estar desatualizados.
        </p>
      )}
      {!carregando && !erro && projetos.length === 0 && (
        <p>Nenhum projeto cadastrado no momento.</p>
      )}
      <div className="cards">
        {projetos.map((p) => (
          <CardProjeto
            key={p.id}
            nome={p.nome}
            descricao={p.descricao}
            tecnologias={p.tecnologias}
            link_github={p.link_github}
            ano={p.ano}
          />
        ))}
      </div>
      <Catalogo />
      <Contato />
    </>
  );
}

export default Inicio;
