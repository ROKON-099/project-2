  import { Link } from "react-router";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card bg-base-100 shadow w-full max-w-sm p-6">
        <h2 className="text-2xl font-bold text-center mb-4">
          Login
        </h2>

        <input className="input input-bordered w-full mb-3" placeholder="Email" />
        <input type="password" className="input input-bordered w-full mb-3" placeholder="Password" />

        <button className="btn btn-primary w-full">
          Login
        </button>

        <p className="text-center mt-4 text-sm">
          Forgot password?{" "}
          <Link to="/forget" className="link link-primary">
            Reset
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
