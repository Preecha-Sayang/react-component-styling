/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';


function Alert(props) {

    return(
        <>
            <div css={css`
                    margin-top: 20px;
                    background-color:${props.background};
                    padding: 15px;
                    border-radius: 10px;
                    color: #fffff;
                    width:400px;
                `}>
                <div css={css`
                    display: flex;
                    gap: 10px
                `}>
                <img src={props.icon} alt="error" /> <h3 css={css`font-size:30px font-weight: bold;`}>{props.title}</h3>
                </div>
            </div>
        </>
    )
}


export default Alert