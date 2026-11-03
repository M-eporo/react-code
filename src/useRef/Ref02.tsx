import React from 'react'

export const Ref02 = () => {
    const [startTime, setStartTime] = React.useState<number | null>(0);
    const [now, setNow] = React.useState<number | null>(0);
    const intervalRef = React.useRef(0);

    function handleStart() {
        if(intervalRef.current) {
            clearInterval(intervalRef.current);
        }
        setStartTime(Date.now());
        setNow(Date.now());
        intervalRef.current = setInterval(() => {
            setNow(Date.now());
        }, 10);
    }

    function handleStop() {
        clearInterval(intervalRef.current);
    }
    
    let secondPassed = 0;
    if(startTime && now ) {
        secondPassed = (now - startTime) / 1000;
    }
    return (
        <div>
            <h1>Time passed: {secondPassed.toFixed(2)} seconds</h1>
            <button onClick={handleStart}>
                Start
            </button>
            <button onClick={handleStop}>
                Stop
            </button>
        </div>
    )
}
