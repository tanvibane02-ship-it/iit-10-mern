import {toast} from 'react-toastify'

export default function CounterV1() {
    function handleIncrClick() {
        //alert("Incr Button Clicked!")
        toast.success("Incr Button Clicked!")
    }
    function handleDecrClick() {
        //alert("Decr Button Clicked!")
        toast.error("Decr Button Clicked!", {autoClose: 2000, position: "top-center", theme: "colored"})
    }
    function handleResetClick(e) {
        //alert("Reset Button Clicked! " + e.target)
        toast("Reset Button Clicked!")
    }
    function handleChange(e) {
        console.log("Text: ", e.target.value)
    }
    return <div>
        <h3>Counter V1</h3>
        <p>No Counting. Only Alerts</p>
        <div>
            <input type="text" onChange={handleChange}/>
        </div>
        <button onClick={handleIncrClick} className="btn btn-primary m-2">Increment</button>
        <button onClick={handleDecrClick} className="btn btn-danger m-2">Decrement</button>
        <button onClick={handleResetClick} className="btn btn-success m-2">Reset</button>
    </div>
}

