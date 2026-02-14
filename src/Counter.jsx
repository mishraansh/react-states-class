import { useState } from "react";

export default function Counter() {
    let [count , setCount] = useState(0)
    let incCount = () => {
    setCount((currCount) => {
        return currCount + 1
        
    })//isi tarah hi pahele kai baad dusara call hoga 2 ka increment hoga

     setCount((currCount) => {
        return currCount + 10
        
    })

    setCount((currCount) => {
        return currCount + 100
        
    })


    setCount((currCount) => {
        return currCount + 1000
        
    })

    setCount((currCount) => {
        return currCount + 10000
        
    })

    
    setCount((currCount) => {
        return currCount + 1000000
        
    })

      setCount((currCount) => {
        return currCount + 10000000
        
    })

    
      setCount((currCount) => {
        return currCount + 100000000
        
    })
      setCount((currCount) => {
        return currCount + 1000000000
        
    })
      setCount((currCount) => {
        return currCount + 10000000000
        
    })
      setCount((currCount) => {
        return currCount + 100000000000
        
    })
}

return(
    <div>
        <h3>Count = {count}</h3>
        <button onClick={incCount}> Increase Count</button>
    </div>
)
}
