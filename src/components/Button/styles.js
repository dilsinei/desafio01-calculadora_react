// src/components/Button/styles.js
import styled from "styled-components";

export const ButtonContainer = styled.button`
    height: 60px;
    background-color: #e8e8e8;
    border: none;
    border-radius: 8px;
    font-size: 20px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.2s;

    &:hover {
        background-color: #d4d4d4;
    }
`;
