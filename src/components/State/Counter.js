import React, { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0);

    const Increment = () => {
        setCount(count + 1);
    }
    return (
        <div>
            <div>Counter</div>
            <h2>{count}</h2>
            <button className="btn btn-primary" onClick={Increment}>Increment</button>
        </div>
    )
}

export default Counter
