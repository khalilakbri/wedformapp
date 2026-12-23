import { useState } from "react";

//Controlled Conponent/form (useState)
function Register(){
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [pass,setPass] = useState("")

    function handleSubmit(e){
        e.preventDefault()
        console.log({name,email,pass})
    }

    return (
        <div>
            <h2>Registeration Form</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" 
                    onChange={(e)=>setName(e.target.value)}/><br/>
                <input type="email" name="email"
                    onChange={(e)=>setEmail(e.target.value)} /> <br/>
                <input type="password" name="pass"
                    onChange={(e)=>setPass(e.target.value)} />

                <input type="submit" value="Register" />
            </form>
        </div>
    )
}

export default Register