import "./App.css";
import Alert from "./components/Alert";
import Button from "./components/Button";
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function App() {
  return (
    <div className="App">
      <div className="button-components-section"
      css={css`
          display: flex;
          flex-direction: column;
          align-items: center;  
      `}>
        {/* Render ตัว Button 2 แบบ */}
        <Button  color="#074EE8" text="Primary" />
        <Button  color="#07A4E8" text="Second"  />
        <Button  color="#DE5753" text="Error" />
        <Button  color="#26B795" text="Success"/>
      </div>
      <hr />
      <div className="alert-components-section"
      css={css`
        display: flex;
        gap: 30px;
        flex-direction: column;
      `}
      >
        {/* Render ตัว Alert 4 แบบ */}
        <Alert color="#F9C8C8" text="This is error alert box" img="frown.png"/>
        <Alert color="#F9D9C8" text="This is warning alert box" img="alert-triangle.png"/>
        <Alert color="#F9EBC8" text="This is info alert box" img="alert-circle.png"/>
        <Alert color="#CEF7CD" text="This is success alert box" img="check-circle.png"/>
      </div>
    </div>
  );
}

export default App;
