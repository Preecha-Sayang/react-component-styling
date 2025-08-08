// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'


function Alert(props) {
return(
    <>
    <div
        css={css`
            background-color: ${props.color};
             width: 650px;
            height: 60px;
            gap: 30px;
            display: flex;
            align-items: center;
            padding: 10px;
            border-radius: 8px;
            `}
    >
        <img src={`/emo/${props.img}`} alt="emotion" />  
        {props.text}


    </div>
    
    
    </>

)
}

export default Alert