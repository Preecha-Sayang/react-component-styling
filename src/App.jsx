import "./App.css";
import Button from './components/Button';
import Alert from './components/Alert'

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button text = "Primary" color = "primary"  />
        <Button text = "Secondary"/>
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert message="This is error alert box"/>
        <Alert message="This is warning alert box"/>
        <Alert message="This is info alert box"/>
        <Alert message="This is success alert box"/> 
      </div>
    </div>
  );
}

export default App;
