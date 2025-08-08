import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";
import Frown from '../src/assets/img/frown.png'
import AlertCircle from '../src/assets/img/alert-circle.png'
import AlertTriangle from '../src/assets/img/alert-triangle.png'
import Check from '../src/assets/img/check-circle.png'

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button title="Large" background="#074EE8"/><br /> 
        <Button title="Large" background= "#DE5753"/>
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert icon={Frown} title="This is error alert box" background ="#edb4b4"/>
        <Alert icon={AlertTriangle} title="This is warning alert box" background ="#f0c6b4"/>
        <Alert icon={AlertCircle} title="This is info alert box" background ="#f5eda4"/>
        <Alert icon={Check} title="This is success alert box" background ="#96f567"/>
      </div>
    </div>
  );
}

export default App;
