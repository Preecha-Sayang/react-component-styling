import React from "react";
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import Error from '../assets/icons/frown.svg';
import Warning from '../assets/icons/alert-triangle.svg';
import Info from '../assets/icons/alert-circle.svg';
import Success from '../assets/icons/check-circle.svg';


const Alert = ({message}) => {
    let colorAlert;
    let iconAlert;
    if (message === "This is error alert box") {
        colorAlert = "#F9C8C8"
        iconAlert = Error;
    }else if(message === "This is warning alert box") {
        colorAlert = "#F9D9C8"
        iconAlert = Warning;
    }else if(message === "This is info alert box") {
        colorAlert = "#F9EBC8"
        iconAlert = Info;
    }else {
        colorAlert = "#CEF7CD"
        iconAlert = Success;
    }

    return (
        <div css = {css`
                display: flex;
                align-items: center;
                justify-content: start;
                margin: 10px;
                width: 650px;
                height: 50px;
                border: none;
                border-radius: 4px;
                color: #444444;
                background-color: ${colorAlert};
                font-size: 16px;
                font-weight: 700;
                `}>
            <div css = {css`
                padding-left: 15px
                `}>
                <img src={iconAlert} alt={iconAlert} 
                css = {css`
                padding-right: 15px
                `}/>
                {message}
            </div>
        </div>
    )
}

export default Alert;

