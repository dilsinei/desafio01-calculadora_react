// src/styles.js
import styled from "styled-components";

export const Container = styled.div`
    width: 100%;
    height: 100vh;
    background-color: #cacaca;

    display: flex;
    align-items: center;
    justify-content: center;
`;

export const Content = styled.div`
    width: 320px; /* tamanho padrão de calculadora */
    height: 480px;
    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);

    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 16px;
`;

export const Display = styled.div`
    width: 100%;
    height: 80px;
    background: #000;
    color: #0f0;
    font-family: "Digital-7";
    font-size: 42px;
    border-radius: 8px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding: 14px;
    box-sizing: border-box;
`;

export const Keypad = styled.div`
    width: 100%;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-gap: 10px;
`;
