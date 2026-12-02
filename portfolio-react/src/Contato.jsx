import { useState } from 'react';

function Contato() {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [aviso, setAviso] = useState('');

  function enviar(e) {
    e.preventDefault();
    setAviso(`Obrigado, ${nome}! Mensagem com ${mensagem.length} caracteres, pronta para envio.`);
    setNome('');
    setMensagem('');
  }

  return (
    <div>
      <h2>Contato</h2>
      
      <form onSubmit={enviar}>
        <div>
          <label>Seu nome:</label>
          <input 
            type="text" 
            value={nome} 
            onChange={(e) => setNome(e.target.value)} 
          />
        </div>

        <div>
          <label>Sua mensagem:</label>
          <textarea 
            value={mensagem} 
            onChange={(e) => setMensagem(e.target.value)} 
          />
        </div>

        <button type="submit">Enviar</button>
      </form>

      <p>Olá, {nome}! Sua mensagem tem {mensagem.length} caracteres.</p>
      
      {aviso && <p>{aviso}</p>}
    </div>
  );
}

export default Contato;
