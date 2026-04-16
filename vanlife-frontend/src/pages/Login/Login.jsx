import {
  Form,
  Link,
  useActionData,
  useNavigation
} from "react-router-dom"
import "./Login.css"


export default function Login() {
  const error = useActionData()
  const navigation = useNavigation()

  return (
    <div className="login-container">
      <h1>Sign in to your account</h1>
      {error &&
        <span className="red" style={{ marginBottom: "20px" }}>
          {error}
        </span>
      }
      <Form 
        method='POST' // default = get so il faut mettre post
        className="login-form"
      >
        <input
          name="email"
          type="email"
          placeholder="Email address"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
        />
        <button disabled={navigation.state === "submitting" }>
          {navigation.state === "submitting" ? "Login in..." : "Log in"}
          Log in
        </button>
      </Form>

      <p className="auth-redirect">
        Don't have an account? <Link to="/register">Create one here</Link>
      </p>
    </div>
  )

}
