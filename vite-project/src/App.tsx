import './App.css'

export default function App() {
  return (
    <div className="body">
      <head>
        <title>Register</title>
      </head>
      <div className="container">
        <h1>Create Account</h1>
        <div className="enter">
          <span>Full Name</span>
          <input type="text"  placeholder="Enter your full name"/>
        </div>
        <div className="enter">
          <span>Email</span>
          <input type="text"  placeholder="Enter your email"/>
        </div>
        <div className="enter">
          <span>Password</span>
          <input type="text"  placeholder="Enter your password"/>
        </div>
        <button type="submit">Register</button>
        <div className="login">
          <span>Already have an account?</span>
          <a href="./Login"> Login</a>
        </div>
      </div>
    </div>
  )
}
