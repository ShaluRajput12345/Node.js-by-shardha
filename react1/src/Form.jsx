const submithandler = (e) =>{
    e.preventDefault()
    console.log("form is submit")
   alert("Successfully form is submited")
}

function From(){
    return(
        <form id="al" onSubmit={submithandler}>
            <input  placeholder="write something"/>
            <button>Click me</button>
        </form>
    )
}

export default From;