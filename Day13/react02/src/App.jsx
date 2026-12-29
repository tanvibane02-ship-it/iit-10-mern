//import './App.css'
import Product from './components/Product';
import CounterV1 from './components/CounterV1';

function App() {
  // empty tag can be used to group multiple child elements instead of <div> tag.
  //  this empty tag/element is called as "fragment".
  // no HTML element is rendered for the fragment.
  return <>
    <main className="container">
      <h1 className="text-danger">Hello, React!</h1>
      <p className="text-primary">This is my second react application.</p>
      <hr/>
      <Product id={1} name="iPhone 17" price={120000.0}>
        <div>Best Seller</div>
        <div>Sale</div>
      </Product>
      <Product id={2} name="Mac Book Pro" price={230000.0}>
        <div>~~~~~~~~~~~~~~</div>
      </Product>
      <hr/>
      <CounterV1/>
      <hr/>
    </main>
  </>
}

export default App
