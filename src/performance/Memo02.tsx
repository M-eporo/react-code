import { useMemo, useState } from "react";

function ExpensiveCalculation(n: number): number {
    console.log(`Calculation: ${n * 2}`);
    for(let i = 0; i < 1000000000; i++) {

    }

    return n * 2;
}

function Memo02() {
    const [num, setNum] = useState(0);
    const [isDark, setIsDark] = useState(false);
    const [calcTime, setCalcTime] = useState(0);


    const calculate = useMemo(() => {
        const startTime= performance.now();
        const calculateResult = ExpensiveCalculation(num);
        const endTime = performance.now();
        setCalcTime(endTime - startTime);
        return calculateResult;
    }, [num]);


    const theme = {
        backgroundColor: isDark ? "black" : "white",
        color: isDark ? "white" : "black",
        padding: "20px",
        minHeight: "100vh",
    };

    return (
        <div style={theme}>
            <h2>useMemo Example</h2>
            <input
                type="number"
                value={num}
                onChange={(e) => setNum(parseInt(e.target.value) || 0)}
                min="0"
                max="100"
            />
            <p>Result: {calculate}</p>
            <p>Calculation Time: {calcTime} ms</p>
            <button onClick={() => setIsDark(!isDark)}>Toggle Theme</button>
            <p>Check console for calculation logs</p>
        </div>
    );
}

export default Memo02;
