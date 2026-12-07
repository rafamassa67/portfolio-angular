import { Link } from 'react-router-dom';

// NaoEncontrada: exibida quando o usuario acessa um endereco que nao existe
function NaoEncontrada() {
  return (
    <>
      <h2>Página não encontrada</h2>
      <p>Este endereço não existe no Portfólio.</p>
      <Link to="/">Voltar para o início</Link>
    </>
  );
}

export default NaoEncontrada;
