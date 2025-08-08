/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Button(props) {
    return(
        <>
            <button css={
                css`width: 170px;
                height: 50px;
                color: white;
                margin-top: 10px;
                background-color:${props.background}`
                }>{props.title}</button>
        </>
    )
}

export default Button