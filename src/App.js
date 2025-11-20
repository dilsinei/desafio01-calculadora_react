// src/App.js
import { Container, Content, Display, Keypad } from "./styles";
import Button from "./components/Button";
import Header from "./components/Header";
import { useState } from "react";
import { evaluate } from "mathjs";

const App = () => {
    const [value, setValue] = useState("0");
    const [lastResult, setLastResult] = useState(null);
    const [waitingForOperand, setWaitingForOperand] = useState(false);

    const handleClick = (label) => {
        if (label === "C") {
            setValue("0");
            setLastResult(null);
            setWaitingForOperand(false);
            return;
        }

        if (label === "=") {
            try {
                let result = evaluate(value).toString();
                if (result.length > 12) result = result.slice(0, 12);
                setValue(result);
                setLastResult(result);
                setWaitingForOperand(true);
            } catch {
                setValue("Erro");
            }
            return;
        }

        if (["+", "-", "*", "/"].includes(label)) {
            if (waitingForOperand) {
                // Substitui o valor atual pelo último resultado + operador
                setValue(lastResult + label);
                setWaitingForOperand(false);
            } else {
                setValue(value + label);
            }
            return;
        }

        // Dígitos
        if (waitingForOperand || value === "0" || value === "Erro") {
            setValue(label);
            setWaitingForOperand(false);
        } else if (value.length < 12) {
            setValue(value + label);
        }
    };

    const buttons = ["C", "/", "*", "-", "7", "8", "9", "+", "4", "5", "6", "=", "1", "2", "3", "0"];

    return (
        <>
            <Header />
            <Container>
                <Content>
                    <Display>{value}</Display>

                    <Keypad>
                        {buttons.map((b) => (
                            <Button key={b} label={b} onClick={() => handleClick(b)} />
                        ))}
                    </Keypad>
                </Content>
            </Container>
        </>
    );
};

export default App;
