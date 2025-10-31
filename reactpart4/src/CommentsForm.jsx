import { use, useState } from "react";

function CommentsForm() {

    let [formData, setFormData] = useState({
        username:"",
        remark:"",
        rating:5
    } )

    let handleInputChange = (event) => {
        setFormData( (currData ) => {
            return{...currData, [event.target.name] : event.target.value }
        })
    }

    let handleSubmit = (event) =>{
        console.log(formData);
        event.preventDefault()
    }

    return(
        <div>
            <h4>Give a commnet</h4>
            <form onSubmit={handleSubmit}>
                <label htmlFor="Username">Username</label>
                <input id="Username" onChange={handleInputChange} value={formData.username} type="text" placeholder="username"/>
                <br/> <br/> 

                <label htmlFor="Remarks" >Remarks</label>
                <textarea id="Remarks" onChange={handleInputChange} value={formData.remarks} placeholder="add few remarks">Remarks</textarea>
                <br/> <br/> 
                <label htmlFor="Rating" >Rating</label>
                <input id="Rating" onChange={handleInputChange} value={formData.rating} type="number" placeholder="rating"min={1} max={10} />
                <br/> <br/> 
                <button>Add Comment</button>
                
            </form>
        </div>
    )
}

export default CommentsForm;