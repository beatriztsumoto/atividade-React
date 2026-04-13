//Exercício 1: O Botão Corporativo Padrão
export default function BotaoVerde() {
  const estiloBotao = {
    backgroundColor: 'darkgreen',
    color: 'white',
    borderRadius: '10px',
    padding: '10px 20px',
    border: 'none',
    cursor: 'pointer'
  };

  return (
    <button style={estiloBotao}>
      Confirmar Cadastro
    </button>
  );
}

//Exercício 2: O Agrupamento Silencioso
export default function CabecalhoLoja() {
  return (
    <>
      <h1>Tech Mundo</h1>
      <p>A sua loja nerd de tecnologias</p>
    </>
  );
}

//Exercício 3: O Botão Polivalente
export default function BotaoUniversal({ textoBotao }) {
  return (
    <button>{textoBotao}</button>
  );
}

//Exercício 4: O Gerador de Crachás Industriais
export default function CrachaVisitante({ nome, acesso }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
      <h2 style={{ margin: 0 }}>{nome}</h2>
      <p>Nível de Acesso: {acesso}</p>
    </div>
  );
}

//Exercício 5: Estilização Dinâmica
export default function AvisoSistema({ mensagem, corAlerta }) {
  return (
    <div style={{ color: corAlerta, fontWeight: 'bold', padding: '10px' }}>
      {mensagem}
    </div>
  );
}

//Exercício 6: Contador de Likes
import { useState } from 'react';

export default function ContadorLikes() {
  const [likes, setLikes] = useState(0);

  return (
    <div>
      <p>Likes: {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>👍 Curtir</button>
    </div>
  );
}

//Exercício 7: O Disjuntor Booleano
import { useState } from 'react';

export default function Disjuntor() {
  const [ligado, setLigado] = useState(false);

  return (
    <div>
      <p>Status: {ligado ? "Sistema ON" : "Sistema OFF"}</p>
      <button onClick={() => setLigado(!ligado)}>
        Interruptor
      </button>
    </div>
  );
}

//Exercício 8: O Clone Reativo (Input)
import { useState } from 'react';

export default function CampoDigitacao() {
  const [termo, setTermo] = useState('');

  return (
    <div>
      <h1>{termo}</h1>
      <input 
        type="text" 
        value={termo} 
        onChange={(e) => setTermo(e.target.value)} 
        placeholder="Digite algo..."
      />
    </div>
  );
}

//Exercício 9: O Guarda Costas (Portão Ternário)
import { useState } from 'react';

export default function AcessoBancario() {
  const [estaLogado, setEstaLogado] = useState(false);

  return (
    <div style={{ marginTop: '20px' }}>
      {estaLogado ? (
        <p style={{ fontSize: '24px' }}>🔑 Bem vindo ao Dashboard</p>
      ) : (
        <button onClick={() => setEstaLogado(true)}>Fazer Login</button>
      )}
    </div>
  );
}

//Exercício 10: O Inspetor de Qualidade Cibernética
import { useState } from 'react';

export default function SenhaSecreta() {
  const [senha, setSenha] = useState('');

  const acessoConcedido = senha === "REACT123";

  return (
    <div style={{ padding: '20px' }}>
      <input 
        type="text" 
        value={senha} 
        onChange={(e) => setSenha(e.target.value)} 
        placeholder="Digite a senha mágica"
      />

      {acessoConcedido ? (
        <p style={{ color: 'lime', fontWeight: 'bold' }}>Acesso Concedido</p>
      ) : (
        <p style={{ color: 'red' }}>Acesso Negado!</p>
      )}
    </div>
  );
}