// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react'

function Button(props) {
    return(
        <>
        <div
        css={css`
            display: flex;
            flex-direction:row;
            width: 400px;
            justify-content: space-between;
            `}
        >
            <p 
            css={css`
                fond-size: 30px;
                `}
            >
            {props.text}
            </p>

            <button
                css={css`
                    background-color: ${props.color};
                    width: 180px;
                    height: 50px;
                    color: white;
                `}
             >
            Large
            </button>
        </div>
        </>

    )

}




export default Button 