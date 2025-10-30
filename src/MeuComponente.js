import React from 'react';
import minhaImagem from './myamoto.jpg'; 

function MeuComponente() {
  return (
    <div style={{
      width: '300px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      textAlign: 'center',
      margin: '20px',
      fontFamily: 'sans-serif'
    }}>
      <img
        src={minhaImagem}
        alt="Minha Imagem Personalizada"
        style={{ width: '100%', borderRadius: '8px' }}
      />
      <h2 style={{ marginTop: '15px' }}>Myamoto Musashi</h2>
      <p>A vida é breve demais para se prender á uma folha!</p>
    </div>
  );
}

export default MeuComponente;