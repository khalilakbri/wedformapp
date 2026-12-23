import { useRef } from "react";

//Uncontrolled conponent/form (useRef)
function Login(){
    const emailRef = useRef("")
    const passRef = useRef("")

    function handleSubmit(event){
        event.preventDefault()
        const email = emailRef.current.value
        const pass = passRef.current.value

        console.log({email,pass})
    }

    return (
        <div>
            <h2>Login Form</h2>
            <form onSubmit={handleSubmit}>
                <input type="email" ref={emailRef}/><br/>
                <input type="password" ref={passRef} /><br/>

                <input type="submit" value="Login" />
            </form>
        </div>
    )
}

export default Login