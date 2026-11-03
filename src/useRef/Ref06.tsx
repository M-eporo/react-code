import React from 'react'

function MyInput({ ref }: { ref: React.Ref<HTMLInputElement> }) {
    return <input ref={ref} />
}

// 親から子へrefを渡して子のDOMにアクセスすることができる
export const Ref06 = () => {
    const inputRef =React.useRef<HTMLInputElement | null>(null);

    function handleClick() {
        if(inputRef.current) {
            inputRef.current.focus();
        }
    }
    return (
        <div>
            <button onClick={handleClick}>Focus Input</button>
            <MyInput ref={inputRef} />
        </div>
    )
}
