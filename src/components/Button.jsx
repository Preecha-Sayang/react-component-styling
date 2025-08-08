import React from "react";
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

const Button = ({
    color,
    text,
    }) => {
        const btnColor =
        color === "primary" ? "#074EE8" : "#07A4E8"
        return (
        <button 
        css = {css`
            display: block;
            margin: 10px;
            width: 170px;
            height: 50px;
            border: none;
            border-radius: 4px;
            color: white;
            background-color: ${btnColor};
            font-size: 16px;
            `}
        >
            {text}
        </button>
        )
    };

export default Button;
