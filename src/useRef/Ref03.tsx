import React, { useRef } from 'react'

export const Ref03 = () => {
    const inputRef = useRef<HTMLInputElement | null>(null);

    function handleInputFocus() {
        inputRef.current?.focus();
    }
    return (
        <div>
            <input type="text" ref={inputRef} />
            <button onClick={handleInputFocus}>Focus Input</button>
        </div>
    )
}
