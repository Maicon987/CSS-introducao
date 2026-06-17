import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center" className={count > 9 ? 'high-count' : ''}>
        
        <div>
          <h1>Começar</h1>
          <p>
            editar <code>src/App.tsx</code> e salvar para testar <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          contagem é {count}
        </button>
      </section>

      
    </>
  )
}

export default App
