import { memo, useCallback, useState, type PropsWithChildren } from "react";

type BtnProps = PropsWithChildren<{
    onClick: () => void;
}>

const Button = memo(({ onClick, children }: BtnProps) => {
    console.log(`${children} Rendering`);
    return <button onClick={onClick}>{children}</button>
});

export default function Memo03() {
    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    const handleIncrement = useCallback(() => {
        setCount((prev) => prev + 1);
    }, []);

    const handleDecrement = useCallback(() => {
        setCount((prev) => prev - 1);
    }, []);

    return (
        <div>
            <div>
                <p>Count: {count}</p>
                <Button onClick={handleIncrement}>+1</Button>
                <Button onClick={handleDecrement}>-1</Button>
            </div>
            <div>
                <p>Text Input: </p>
                <input type="text" value={text} onChange={e => setText(e.target.value)} />
            </div>
        </div>
    );
}
