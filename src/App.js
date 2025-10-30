import React from 'react';
import MeuComponente from './MeuComponente'; 
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Atividade Prática de React</h1>
        <MeuComponente /> {/* Aqui estamos usando o componente! */}
      </header>
    </div>
  );
}

export default App;