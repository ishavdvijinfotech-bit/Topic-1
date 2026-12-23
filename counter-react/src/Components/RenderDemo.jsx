import { useState, useEffect, useLayoutEffect } from "react";

function RenderDemo() {

    const [count, setCount] = useState(0);

    console.log("1. Component Body - Render");

    useLayoutEffect(() => {
        console.log("2. useLayoutEffect");

    });

    useEffect(() => {
        console.log("3. useEffect");

    });

    function handleClick() {

        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);

    }

    return (
        <div>
            <h1>React Render Demo</h1>

            <h2>Count: {count}</h2>

            <button onClick={handleClick}>
                Increase Count 3 Times
            </button>
        </div>
    );
}

export default RenderDemo;