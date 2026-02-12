import "./signup.css"

function SignUp() {
    const session_token = localStorage.getItem("session")
    if (session_token) {
        const navigator = useNavigate()
        navigator("/", { replace: true })
    }

    return (
        <div className="container">
            <div className="block">
                <h1>Sign Up</h1>
                <form>
                    <label htmlFor="email">Email: </label>
                    <input type="email" placeholder="Email" />
                    <label htmlFor="password">Password: </label>
                    <input type="password" placeholder="Password" />
                    <div className="ext">
                        <ul>
                            <li className="done">Uppercase characters</li>
                            <li>Numbers & symbols</li>
                        </ul>
                        <p>By clicking "Sign Up", you agree with our Terms of Service and Privacy Policy.</p>
                    </div>
                    <input type="submit" value="Sign Up" />
                </form>
            </div>
        </div>
    )
}

export default SignUp