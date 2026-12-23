import { useState, useEffect } from "react";

function Clock() {
    const [time, setTime] = useState(new Date());
    const [name, setName] = useState("");

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            <h1>Live Clock</h1>

            <h2>{time.toLocaleTimeString()}</h2>

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <h3>Hello, {name}</h3>
        </div>
    );
}

export default Clock;