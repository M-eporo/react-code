import React from 'react'

export const Memo04 = () => {
    const [name, setName] = React.useState("");
    const [address, setAddress] = React.useState("");
    return (
        <div>
            <label htmlFor="name">
                Name:
                <input type="text" value={name} id="name" onChange={(e) => setName(e.target.value)} />
            </label>
            <label htmlFor="address">
                Address:
                <input type="text" value={address} id="address" onChange={(e) => setAddress(e.target.value)} />
            </label>
            <Greeting name={name} />
        </div>
    )
}

const Greeting = React.memo(({ name }: { name: string }) => {
    console.log("Greeting Component is rendered");
    return <h3>Hello, {name}!!</h3>
});

