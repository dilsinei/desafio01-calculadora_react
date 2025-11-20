// src/components/input/styles.js
import styled from "styled-components";

export const InputContainer = styled.div`
    width: 100%;
    height: 75px;
    background-color: #000;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    font-size: 28px;
    font-family: "Digital-7", "Courier New", monospace; /* ✅ Prioriza Digital-7 */
    color: #0f0;
    padding: 0 15px;
    box-shadow: inset 0 0 8px rgba(0, 255, 0, 0.4);
    border-radius: 4px;

    input {
        width: 100%;
        height: 100%;
        background: transparent;
        border: none;
        text-align: right;
        font-size: inherit;
        font-family: inherit;
        color: inherit;
        outline: none;
        caret-color: transparent;
    }
`;
