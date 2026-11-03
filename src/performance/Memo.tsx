import { memo, useEffect, useRef, useState } from "react"

const ExpensiveChild = memo(({ data }: { data: string }) => {
    console.log("child rendered");
    const renderCount = useRef(0);

    function renderCounter() {
        renderCount.current += 1;
    }
    useEffect(() => {
        renderCounter();
    }, [data]);

    return (
        <div style={{ padding: "10px" , border: "1px solid blue" }}>
            <h3>Child component</h3>
            <p>Data: {data}</p>
            <p>Render count: {renderCount.current}</p>
        </div>
    );
})

function Memo() {
    const [count, setCount] = useState(0);
    const [childData, setChildData] = useState("Initial");
    console.log("parent rendered");
    return (
        <div>
            <h2>React.memo Demo</h2>
            <button onClick={() => setCount(prev => prev + 1)}>
                Parent Count: {count}
            </button>
            <button onClick={() => setChildData(`Updated: ${Date.now()}`)}>
                Update Child Data
            </button>
            <ExpensiveChild data={childData} />
        </div>
    )
}
export default Memo;
