import { useState } from 'react';
import './Counter.css'
const Counter = () => {
    const [count, setCount] = useState(0);
    const increase = () => {
        setCount(count + 1)
    }
    const decrease = () => {
        setCount(count - 1)
    }
    const reset = () => {
        setCount(0)
    }
    return (
        <div>
            <div className="Counter_box" >
                <button onClick={increase}>+</button>
                <h2>{count}</h2>
                <button onClick={decrease}>-</button>
            </div>
            <button onClick={reset}>Reset</button>
        </div>
    );
};

export default Counter;