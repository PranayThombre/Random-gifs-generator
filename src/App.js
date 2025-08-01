import logo from './logo.svg';
import './App.css';
import Random from './component/Random';
import Tag from './component/Tag';

function App() {
  return (
    <div className="App">
      
      <div>
        <div>
        <h1>Random GIFS</h1>
        </div>
        <div>
          <Random></Random>
          <Tag></Tag>
        </div>
      </div>
    </div>
  );
}

export default App;
