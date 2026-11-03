import React, { useRef } from 'react'

export const Ref01 = () => {
    const ref = useRef(0);
    console.log("Rendered");
    function handleClick() {
        ref.current += 1;
        alert(`You Clicked ${ref.current} times`);
    }
    return (
        <div>
            <button onClick={handleClick}>Click</button>
        </div>

    )
}
