import logo from './logo.svg';
import './App.css';
import ProductList from './product';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs."
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>

      <main style={{ padding: '1rem', maxWidth: 800, margin: '0 auto' }}>
        <ProductList />
      </main>
    </div>
  );
}

export default App;