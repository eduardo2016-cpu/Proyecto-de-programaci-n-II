import React, { useState } from 'react';

function App() {
  const [encendido, setEncendido] = useState(false);
  
  const alternarInterruptor = () => {
    setEncendido(!encendido);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'Arial'}}>
    
      <h2>El sistema está: {encendido ? 'Encendido' : 'Apagado'}</h2>

      
      <button
        onClick={alternarInterruptor}
        style={{
          padding: '12px 24px',
          fontSize: '18px',
          backgroundColor: encendido ? '#4CAF50' : '#f44336',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontWeight: 'bold',
        }}
      >
        {encendido ? 'Apagar' : 'Encender'}
      </button>
    </div>
  );
}
export default App;